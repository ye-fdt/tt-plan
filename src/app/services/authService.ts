import axios from "axios";
import jwtDecode, { JwtPayload } from "jwt-decode";
import { FuseUtils } from "@fuse";
import i18n from "i18next";
import history from "../../@history";

import { CurrentUser, Password } from "app/types/user";
import { normalizeApiData } from "app/utils/apiResponse";
import { logoutUser } from "app/state/user";

class AuthService extends FuseUtils.EventEmitter {
  [x: string]: any;
  isRefreshingToken: boolean = false;
  refreshingTokenSubscribers: Object[] = [];

  init() {
    this.setInterceptors();
    this.handleAuthentication();
  }

  /**
   * Axios errors interceptor
   */
  setInterceptors = () => {
    axios.interceptors.response.use(
      (response) => normalizeApiData(response),
      (err) => {
        const normalizedResponse = normalizeApiData(err.response);
        const originalRequest = err.config;
        if (err.response.status === 401) {
          if (normalizedResponse.message === "Unauthorized") {
            // if (!this.isRefreshingToken) {
            //   this.isRefreshingToken = true;
            //   this.refreshToken();
            // }
            history.push({
              pathname: "/login",
            });
            //this.refreshToken();
            // return new Promise((resolve) => {
            //   this.refreshingTokenSubscribers.push((data: any) => {
            //     originalRequest.headers.Authorization = "Bearer " + data.token;
            //     this.setSession(data.token, data.refreshToken);
            //     resolve(axios(originalRequest));
            //   });
            // });
          } else {
            // if you ever get an unauthorized response, logout the user
            return new Promise((reject) => {
              this.emit("onAutoLogout", i18n.t("login.alert.error"));
              this.setSession(null, null);
              reject(normalizedResponse.message);
            });
          }
        }
        return Promise.reject(normalizedResponse.message);
      }
    );
  };

  /**
   * Handle authentification
   *
   * @return {void}
   */
  handleAuthentication = (): void => {
    const accessToken = this.getAccessToken();
    const refreshToken = this.getRefreshToken();

    // if (!accessToken) {
    //   this.emit("onNoAccessToken");
    //   return;
    // }
    if (this.isAuthTokenValid(accessToken)) {
      this.setSession(accessToken, refreshToken);
      this.emit("onAutoLogin", true);
    } else {
      this.setSession(null, null);
      this.emit("onAutoLogout", "access token expired");
    }
  };

  /**
   * Login service
   *
   * @param {string} _email
   * @param {string} _password
   * @returns {Promise<CurrentUser | string}
   */
  login = (
    _email: string,
    _password: string
  ): Promise<CurrentUser | string> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/login", {
          email: _email,
          password: _password,
        })
        .then((response: any) => {
          if (response.accessToken) {
            this.setSession(response.accessToken, response.refreshToken);
            const loadUserSession = Promise.resolve(this.loadUserSession());

            loadUserSession.then((user: any) => {
              resolve({
                roles: user.roles.length && user.roles,
                user: user.user,
              });
            });
          } else {
            reject(response);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  };

  /**
   * Submit for register service
   *
   * @param {AddUserForm} userModel
   * @returns {Promise<string>}
   */
  register = (userModel: any): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/register", userModel)
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          resolve(normalizedResponse);
        })
        .catch((error) => {
          const normalizedError = normalizeApiData(error);
          reject(normalizedError);
        });
    });
  };

  /**
   * Load current user session service
   *
   * @returns {Promise<CurrentUser | string>}
   */
  loadUserSession = (): Promise<CurrentUser | string> => {
    return new Promise((resolve, reject) => {
      axios
        .get("/me?expand=team,desk", {
          data: {
            access_token: this.getAccessToken(),
          },
        })
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          if (normalizedResponse) {
            const user = normalizedResponse;
            resolve({
              roles: user.roles.length && user.roles,
              user,
            });
          } else {
            reject(normalizedResponse.error);
          }
        });
    });
  };

  /**
   * Set current user session
   *
   * @param {string} accessToken
   * @returns {void}
   */
  setSession = (accessToken: string | null, refreshToken: string): void => {
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    } else {
      localStorage.removeItem("refreshToken");
    }

    if (accessToken) {
      localStorage.setItem("jwt_access_token", accessToken);
      axios.defaults.headers.common.Authorization = "Bearer " + accessToken;
    } else {
      localStorage.removeItem("jwt_access_token");
      delete axios.defaults.headers.common.Authorization;
    }
  };

  /**
   * Logout
   *
   * @returns {void}
   */
  logout = (): void => {
    this.setSession(null, null);
  };

  /**
   * Forgot password service
   *
   * @param {string} email
   */
  forgotPassword = (email: string): Promise<string | any> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/forgot-password", email)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  };

  /**
   * Check token validation
   *
   * @param {string} accessToken
   * @returns {boolean}
   */
  isAuthTokenValid = (accessToken: string): boolean => {
    if (!accessToken) {
      return false;
    }
    const decoded: JwtPayload = jwtDecode(accessToken);
    const currentTime = Date.now() / 1000;
    if (decoded.exp < currentTime) {
      return false;
    } else {
      return true;
    }
  };

  /**
   * Get access token from local storage
   *
   * @returns {string | null}
   */
  getAccessToken = (): string | null => {
    return window.localStorage.getItem("jwt_access_token");
  };

  /**
   * Get access refreshToken from local storage
   *
   * @returns {string | null}
   */
  getRefreshToken = (): string | null => {
    return window.localStorage.getItem("refreshToken");
  };

  /**
   * Reset password service
   *
   * @param {Password} data
   * @param {string} token
   * @returns {Promise<string>}
   */
  resetPassword = (data: Password): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post(`/reset-password/${data.code}`, { password: data.newPassword })
        .then((response) => {
          resolve(response.data.data.shift());
        })
        .catch((error) => {
          reject(error);
        });
    });
  };

  /**
   * Refresh token service
   *
   */
  refreshToken = () => {
    const getTokenFromAsyncStorage = async () => {
      const token = localStorage.getItem("refreshToken");
      return token;
    };
    delete axios.defaults.headers.common["Authorization"];

    getTokenFromAsyncStorage().then((token) => {
      const body = { refresh_token: token };
      axios
        .post("/refresh-token", body)
        .then(async function (response: any) {
          axios.defaults.headers.common.Authorization =
            "Bearer " + response.data.accessToken;
          this.setSession(
            response.data.accessToken,
            response.data.refresh_token
          );
        })
        .catch(async function () {
          this.logout();
        });
    });
  };
}

const instance = new AuthService();

export default instance;
