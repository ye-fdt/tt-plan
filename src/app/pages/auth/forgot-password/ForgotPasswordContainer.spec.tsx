import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { createStore } from "redux";
import ForgotPasswordContainer from "./ForgotPasswordContainer";

const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xxx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};
const initialState = {
  user, // or an initial user object
  auth: {
    loading: true,
  },
};
jest.mock("app/styles/theme.style.ts", () => ({
  centerTheme: jest.fn().mockReturnValue({
    root: "mock-root",
    wrapper: "mock-wrapper",
    contentWrapper: "mock-contentWrapper",
    content: "mock-content",
  }),
}));
const reducer = (state = initialState) => state;

// Create a test store using the reducer
const store = createStore(reducer);

// Wrap the component with a Provider component passing the store as a prop

describe("ForgotPasswordContainer", () => {
  it("should render ForgotPasswordContainer component correctly", () => {
    // Render ForgotPasswordContainer
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ForgotPasswordContainer />
        </BrowserRouter>
      </Provider>
    );
  });
});
