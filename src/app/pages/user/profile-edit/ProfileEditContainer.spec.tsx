import { render } from "@testing-library/react";
import { User } from "app/types/user";
import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { createStore } from "redux";
import ProfileEditContainer from "./ProfileEditContainer";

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

jest.mock("app/styles/materialCard.style.ts", () => ({
  useMaterialCardStyles: jest.fn().mockReturnValue({
    root: "mock-root",
    content: "mock-content",
    media: "mock-media",
    expand: "mock-expand",
    expandOpen: "mock-expandOpen",
    avatar: "mock-avatar",
    layoutHeader: "mock-layoutHeader",
  }),
}));
const reducer = (state = initialState) => state;
// Create a test store using the reducer
const store = createStore(reducer);

describe("ProfileEditContainer", () => {
  it("should render ProfileEditContainer component correctly", () => {
    // Render ProfileEditContainer
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProfileEditContainer />
        </BrowserRouter>
      </Provider>
    );
  });
});
