import moxios from "moxios";

import { register, forgotPassword, resetPassword } from "app/state/auth";
import { store } from "app/state";
import { mockApiResponse } from "app/utils/automatisationTest";
import { User } from "app/types/user";
import { AuthState } from "app/state/auth";
import { UserState } from "app/state/user";

type State = {
  auth: AuthState;
  user: UserState;
};

describe("fetchPosts action", () => {
  beforeEach(() => {
    moxios.install();
  });

  afterEach(() => {
    moxios.uninstall();
  });

  const user: User = {
    firstname: "xxx",
    lastname: "xxx",
    id: "1",
    email: "xxx@email.com",
    roles: ["ROLE_EMPLOYEE"],
  };
  const newPassword = "Test@123456";
  const token = "123546789azertyuiop";

  it("Should dispatch register action creator and verify if store is updated correctly", () => {
    mockApiResponse({ user });
    // @ts-ignore
    return store.dispatch(register(user)).then(() => {
      const newState: State | any = store.getState();
      expect(newState.auth.loading).toBe(false);
      expect(newState.auth.user).toBe(user);
    });
  });

  it("Should dispatch forgotPassword action creator and verify if store is updated correctly", () => {
    mockApiResponse();
    // @ts-ignore
    return store.dispatch(forgotPassword(user.email)).then(() => {
      const newState: State | any = store.getState();
      expect(newState.auth.loading).toBe(false);
    });
  });

  it("Should dispatch resetPassword action creator and verify if store is updated correctly", () => {
    mockApiResponse();
    // @ts-ignore
    return store.dispatch(resetPassword(newPassword, token)).then(() => {
      const newState: State | any = store.getState();
      expect(newState.auth.loading).toBe(false);
    });
  });
});
