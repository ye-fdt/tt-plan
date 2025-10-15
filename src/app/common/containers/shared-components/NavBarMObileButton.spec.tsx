import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import NavbarMobileToggleButtonContainer from "./NavbarMobileToggleButtonContainer";

const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};
const initialState = {
  user, // or an initial user object
};

const reducer = (state = initialState) => state;

// Create a test store using the reducer
const store = createStore(reducer);

// Wrap the component with a Provider component passing the store as a prop

describe("NavbarMobileToggleButtonContainer", () => {
  it("should render NavbarMobileToggleButtonContainer component correctly", () => {
    // Render UserMenuContainer
    render(
      <Provider store={store}>
        <NavbarMobileToggleButtonContainer className={""} />
      </Provider>
    );
  });
});
