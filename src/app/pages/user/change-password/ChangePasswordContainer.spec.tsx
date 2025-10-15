import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { createStore } from "redux";
import ChangePasswordContainer from "./ChangePasswordContainer";

const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};

const initialState = {
  user, // or an initial user object
  fuse: {
    settings: {
      current: {
        theme: {
          navbar: "navbar",
        },
        layout: {
          config: {
            scroll: "body",
            leftSidePanel: {
              display: "test",
            },
            toolbar: {
              display: "display",
              position: "above",
            },
            navbar: {
              folded: "test",
              toolbar: "toolbar",
            },
          },
        },
      },
    },
    navbar: "test",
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

describe("NotesListContainer", () => {
  it("should render NotesListContainer component correctly", () => {
    // Render NotesListContainer
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ChangePasswordContainer />
        </BrowserRouter>
      </Provider>
    );
  });
});
