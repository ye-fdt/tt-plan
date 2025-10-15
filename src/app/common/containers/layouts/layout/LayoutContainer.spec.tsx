import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { createStore } from "redux";
import LayoutContainer from "./LayoutContainer";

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
    dialog: {
      state: "state",
    },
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
const initialStateContent = {
  user, // or an initial user object
  fuse: {
    settings: {
      current: {
        theme: {
          navbar: "navbar",
        },
        layout: {
          config: {
            scroll: "content",
            leftSidePanel: {
              display: "tes",
            },
            footer: {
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
jest.mock("app/styles/fuseBodyContent.style.ts", () => ({
  useFuseBodyContentStyles: jest.fn().mockReturnValue({
    root: "mock-root",
    wrapper: "mock-wrapper",
    contentWrapper: "mock-contentWrapper",
    content: "mock-content",
  }),
}));
const reducer = (state = initialState) => state;
const reducerContent = (state = initialStateContent) => state;
// Create a test store using the reducer
const store = createStore(reducer);
const storeContent = createStore(reducerContent);
// Wrap the component with a Provider component passing the store as a prop

describe("LayoutContainer", () => {
  it("should render LayoutContainer component correctly", () => {
    // Render UserMenuContainer
    render(
      <Provider store={store}>
        <BrowserRouter>
          <LayoutContainer children={""} />
        </BrowserRouter>
      </Provider>
    );
  });
  it("should render LayoutContainer component correctly when scroll is content", () => {
    // Render UserMenuContainer
    render(
      <Provider store={storeContent}>
        <BrowserRouter>
          <LayoutContainer children={""} />
        </BrowserRouter>
      </Provider>
    );
  });
});
