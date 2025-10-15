import userReducer from "./user.reducer";
import * as types from "./user.actions";

describe("Note Reducer", () => {
  const initialState = {
    roles: ["ROLE_EMPLOYEE"],
    user: null,
    loading: false,
    error: "",
  };
  it("Should return default state", () => {
    const newState = userReducer(undefined, {});
    expect(newState).toEqual(initialState);
  });

  describe("Should return new state if receiving type", () => {
    const user = {
      firstname: "xxx",
      lastname: "xxx",
      id: "1",
      email: "xx@email.com",
      roles: ["ROLE_EMPLOYEE"],
    };
    const roles = ["super_admin"];
    const error = "Error";

    it("Should handle SET_USER_DATA", () => {
      const newState = userReducer(undefined, {
        type: types.SET_USER_DATA,
        payload: { user, roles },
      });
      expect(newState).toEqual({
        ...initialState,
        roles,
        user,
      });
    });

    it("Should handle LOADING_DONE", () => {
      const newState = userReducer(undefined, {
        type: types.LOADING_DONE,
      });
      expect(newState).toEqual(initialState);
    });

    it("Should handle USER_LOGGED_OUT", () => {
      const newState = userReducer(undefined, {
        type: types.USER_LOGGED_OUT,
      });
      expect(newState).toEqual(initialState);
    });

    it("Should handle LOAD_USER_START", () => {
      const newState = userReducer(undefined, {
        type: types.LOAD_USER_START,
      });
      expect(newState).toEqual({ ...initialState, loading: true });
    });

    it("Should handle LOAD_USER_SUCCESS", () => {
      const newState = userReducer(undefined, {
        type: types.LOAD_USER_SUCCESS,
        payload: user,
      });
      expect(newState).toEqual({ ...initialState, user });
    });

    it("Should handle LOAD_USER_FAILURE", () => {
      const newState = userReducer(undefined, {
        type: types.LOAD_USER_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({ ...initialState, error });
    });

    it("Should handle UPDATE_PROFILE_START", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PROFILE_START,
      });
      expect(newState).toEqual({ ...initialState, loading: true });
    });

    it("Should handle UPDATE_PROFILE_SUCCESS", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PROFILE_SUCCESS,
        payload: user,
      });
      expect(newState).toEqual({ ...initialState, user });
    });

    it("Should handle UPDATE_PROFILE_FAILURE", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PROFILE_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({ ...initialState, error });
    });

    it("Should handle UPDATE_PASSWORD_START", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PASSWORD_START,
      });
      expect(newState).toEqual({ ...initialState, loading: true });
    });

    it("Should handle UPDATE_PASSWORD_SUCCESS", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PASSWORD_SUCCESS,
      });
      expect(newState).toEqual(initialState);
    });

    it("Should handle UPDATE_PASSWORD_FAILURE", () => {
      const newState = userReducer(undefined, {
        type: types.UPDATE_PASSWORD_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({ ...initialState, error });
    });
  });
});
