import axios from "axios";

import {
  User,
  Password,
  DataLoadUsers,
  UsersTypeResponseApi,
  EditUserForm,
  ProfileForm,
} from "app/types/user";
import { normalizeApiData } from "app/utils/apiResponse";
import { queryBuilderFunction } from "app/utils/queryBuilder";

/**
 * Define user services
 */
const userService = {
  /**
   * Put connected user profile service
   *
   * @param {ProfileForm} userModel
   * @returns {Promise<ProfileForm | string>}
   */
  putUserMe: (userModel: ProfileForm): Promise<User | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/user/${userModel.id}`, userModel)
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          resolve(normalizedResponse);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Put connected user information service
   *
   * @param {EditUserForm} userModel
   * @returns {Promise<User | string>}
   */
  updateUserInformation: (userModel: EditUserForm): Promise<User | string> => {
    /**
     * Init data to send
     */
    const data = {
      firstname: userModel?.firstname,
      lastname: userModel?.lastname,
      email: userModel?.email,
      roles: userModel?.roles,
      teamId: userModel?.teamId,
    };
    return new Promise((resolve, reject) => {
      axios
        .put(`/user/${userModel.id}`, data)
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          resolve(normalizedResponse);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * check user by mail
   *
   * @param {string} email
   */
  checkUserByEmail: (email: string) => {
    return new Promise((resolve, reject) => {
      axios
        .post(
          queryBuilderFunction({
            link: `/user/byemail`,
          }),
          { email: email }
        )
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Put connected user password service
   *
   * @param {Password} passwordModel
   * @returns {Promise<string>}
   */
  putPassword: (passwordModel: Password): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/update-password", {
          actualPassword: passwordModel.currentPassword,
          newPassword: passwordModel.newPassword,
        })
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          resolve(normalizedResponse);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Get users service
   *
   * @param {DataLoadUsers} data
   * @returns {Promise<User[]>}
   */
  getUsers: (data: DataLoadUsers): Promise<UsersTypeResponseApi> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/users`,
            limit: data.limit,
            page: data.page,
            expand: "team",
            searchQuery: [
              {
                field: "role",
                value: data.filters.role || "",
              },
              {
                field: "name",
                value: data.searchTerm || "",
              },
              {
                field: "teamType",
                value: data.filters.teamType,
              },
            ],
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Get user by id
   *
   * @param {string} id
   * @returns {Promise<User>}
   */
  loadUserById: (id: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/user/${id}`,
            expand: "team",
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Delete user service
   *
   * @param {string} id
   */
  deleteUser: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/user/${id}`,
          })
        )
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

/**
 * Export user services
 */
export default userService;
