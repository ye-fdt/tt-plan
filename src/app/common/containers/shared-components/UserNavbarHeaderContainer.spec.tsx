import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import UserNavbarHeaderContainer from "./UserNavbarHeaderContainer";

const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};
const initialState = {
  user: {
    user,
  },
};
const initialStateEmptyUser = {
  user: {
    user: null,
  },
};
const reducer = (state = initialState) => state;
const reducerEmptyUser = (state = initialStateEmptyUser) => state;
// Create a test store using the reducer
const store = createStore(reducer);
const storeEmptyUser = createStore(reducerEmptyUser);
// Wrap the component with a Provider component passing the store as a prop

describe("UserNavbarHeaderContainer", () => {
  it("should render UserNavbarHeaderContainer component correctly", () => {
    // Render UserMenuContainer
    render(
      <Provider store={store}>
        <UserNavbarHeaderContainer />
      </Provider>
    );
  });
  it("should render UserNavbarHeaderContainer component correctly when user is null ", () => {
    // Render UserMenuContainer
    render(
      <Provider store={storeEmptyUser}>
        <UserNavbarHeaderContainer />
      </Provider>
    );
  });
});
