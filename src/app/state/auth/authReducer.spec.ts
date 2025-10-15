import authReducer from "./auth.reducer";
import * as types from "./auth.actions";

describe("Note Reducer", () => {
  const initialState = {
    success: false,
    error: {
      email: null,
      password: null,
    },
    loading: false,
    user: {},
  };
  it("Should return default state", () => {
    const newState = authReducer(undefined, {});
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
    const error = "Error";

    it("Should handle LOGIN_START", () => {
      const newState = authReducer(undefined, {
        type: types.LOGIN_START,
      });
      expect(newState).toEqual({
        ...initialState,
        loading: true,
      });
    });

    it("Should handle LOGIN_SUCCESS", () => {
      const newState = authReducer(undefined, {
        type: types.LOGIN_SUCCESS,
      });
      expect(newState).toEqual({
        ...initialState,
        success: true,
      });
    });

    it("Should handle LOGIN_FAILURE", () => {
      const newState = authReducer(undefined, {
        type: types.LOGIN_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({
        ...initialState,
        error,
      });
    });

    it("Should handle ACTIVATE_ACCOUNT_SUCCESS", () => {
      const newState = authReducer(undefined, {
        type: types.ACTIVATE_ACCOUNT_SUCCESS,
        payload: user,
      });
      expect(newState).toEqual({
        ...initialState,
        user,
      });
    });

    it("Should handle ACTIVATE_ACCOUNT_FAILURE", () => {
      const newState = authReducer(undefined, {
        type: types.ACTIVATE_ACCOUNT_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({
        ...initialState,
        error,
      });
    });

    it("Should handle FORGOT_PASSWORD_START", () => {
      const newState = authReducer(undefined, {
        type: types.FORGOT_PASSWORD_START,
      });
      expect(newState).toEqual({
        ...initialState,
        loading: true,
      });
    });

    it("Should handle FORGOT_PASSWORD_SUCCESS", () => {
      const newState = authReducer(undefined, {
        type: types.FORGOT_PASSWORD_SUCCESS,
      });
      expect(newState).toEqual(initialState);
    });

    it("Should handle FORGOT_PASSWORD_FAILURE", () => {
      const newState = authReducer(undefined, {
        type: types.FORGOT_PASSWORD_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({
        ...initialState,
        error,
      });
    });

    it("Should handle RESET_PASSWORD_START", () => {
      const newState = authReducer(undefined, {
        type: types.RESET_PASSWORD_START,
      });
      expect(newState).toEqual({
        ...initialState,
        loading: true,
      });
    });

    it("Should handle RESET_PASSWORD_SUCCESS", () => {
      const newState = authReducer(undefined, {
        type: types.RESET_PASSWORD_SUCCESS,
      });
      expect(newState).toEqual(initialState);
    });

    it("Should handle RESET_PASSWORD_FAILURE", () => {
      const newState = authReducer(undefined, {
        type: types.RESET_PASSWORD_FAILURE,
        payload: error,
      });
      expect(newState).toEqual({
        ...initialState,
        error,
      });
    });
  });
});
