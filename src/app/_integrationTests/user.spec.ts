import moxios from "moxios";

import { updateProfile, updatePassword } from "app/state/user";
import { store } from "app/state";
import { mockApiResponse } from "app/utils/automatisationTest";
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
  const user = {
    firstname: "xxx",
    lastname: "xxx",
    id: "1",
    email: "xxx@email.com",
    roles: ["ROLE_EMPLOYEE"],
  };
  const passwordModel = {
    currentPassword: "12345678",
    newPassword: "12345678",
  };

  it("Should dispatch updateProfile action creator and verify if store is updated correctly", () => {
    mockApiResponse({ user });
    // @ts-ignore
    return store.dispatch(updateProfile(user)).then(() => {
      const newState: State | any = store.getState();
      expect(newState.user.user).toBe(user);
    });
  });

  it("Should dispatch updatePassword action creator and verify if store is updated correctly", () => {
    mockApiResponse({ passwordModel });
    // @ts-ignore
    return store.dispatch(updatePassword(passwordModel)).then(() => {
      const newState: State | any = store.getState();
      expect(newState.user.loading).toBe(false);
    });
  });
});
