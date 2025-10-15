import { render } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import FooterLayoutComponent from "./FooterLayoutComponent";


const initialState = {
  fuse: {
    settings: {
      current: {
        theme:{
          navbar:'navbar'
        },
        layout: {
          config: {
            scroll:'body',
            leftSidePanel:{
              display:'test'
            },
            toolbar:{
              display:'display',
              position:'above'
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
  },};

jest.mock("app/styles/materialCard.style.ts", () => ({
  useMaterialCardStyles: jest.fn().mockReturnValue({
    root: 'mock-root',
    content: 'mock-content',
    media: 'mock-media',
    expand: 'mock-expand',
    expandOpen: 'mock-expandOpen',
    avatar: 'mock-avatar',
    layoutHeader: 'mock-layoutHeader',
  }),
}));
const reducer = (state = initialState) => state;
// Create a test store using the reducer
const store = createStore(reducer);

describe("FooterLayoutComponent", () => {
  it("should render FooterLayoutComponent component correctly", () => {
    // Render FooterLayoutComponent
    render(
      <Provider store={store}>
        <FooterLayoutComponent  />
      </Provider>
    );
  });
});
