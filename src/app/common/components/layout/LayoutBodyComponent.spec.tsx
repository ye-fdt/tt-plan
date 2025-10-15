import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps } from "app/utils/automatisationTest";
import LayoutBodyComponent from "./LayoutBodyComponent";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<LayoutBodyComponent {...props} />);
  return component;
};

jest.mock("app/styles/fuseBodyContent.style.ts", () => ({
  __esModule: true,
  default: jest.fn().mockReturnValue({
    root: "mocked-root-class",
    wrapper: "mocked-wrapper-class",
    contentWrapper: "mocked-content-wrapper-class",
    content: "mocked-content-class",
  }),
}));

describe("Render Content Component", () => {
  let wrapper: ShallowWrapper;
  beforeEach(() => {
    wrapper = setUp();
  });
  it("Should render component without crashing", () => {
    expect(wrapper.exists()).toBe(true);
  });

  describe("Have props note", () => {
    let expectedProps: Object;
    beforeEach(() => {
      expectedProps = {
        toolbarTheme: undefined,
        user: undefined,
        dispatch: undefined,
        navbarTheme: undefined,
        navbar: "",
        folded: "",
        foldedAndClosed: false,
        foldedAndOpened: false,
        children: "",
        config: {
          navbar: {
            display: "test",
            position: "left",
          },
          footer: {
            display: "test",
            position: "below",
          },
          leftSidePanel: {
            display: "test",
          },
          toolbar: {
            display: "test",
            position: "below",
            style: "fixed",
          },
        },
        routes: undefined,
      };
      wrapper = setUp(expectedProps);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          toolbarTheme: undefined,
          user: undefined,
          dispatch: undefined,
          navbarTheme: undefined,
          navbar: "",
          folded: "",
          foldedAndClosed: false,
          foldedAndOpened: false,
          children: "",
          config: {
            navbar: {
              display: "test",
              position: "left",
            },
            footer: {
              display: "test",
              position: "below",
            },
            leftSidePanel: {
              display: "test",
            },
            toolbar: {
              display: "test",
              position: "above",
              style: "fixed",
            },
          },
          routes: undefined,
        };
        const propsError = checkProps(LayoutBodyComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
  describe("Have props note when position is right", () => {
    let expectedProps: Object;
    beforeEach(() => {
      expectedProps = {
        toolbarTheme: undefined,
        user: undefined,
        dispatch: undefined,
        navbarTheme: undefined,
        navbar: "",
        folded: "",
        foldedAndClosed: false,
        foldedAndOpened: false,
        children: "",
        config: {
          navbar: {
            display: "test",
            position: "right",
          },
          footer: {
            display: "test",
            position: "above",
            style: "fixed",
          },
          leftSidePanel: {
            display: "test",
          },
          toolbar: {
            display: "test",
            position: "below",
            style: "fixed",
          },
        },
        routes: undefined,
      };
      wrapper = setUp(expectedProps);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          toolbarTheme: undefined,
          user: undefined,
          dispatch: undefined,
          navbarTheme: undefined,
          navbar: "",
          folded: "",
          foldedAndClosed: false,
          foldedAndOpened: false,
          children: "",
          config: {
            navbar: {
              display: "test",
              position: "right",
            },
            footer: {
              display: "test",
            },
            leftSidePanel: {
              display: "test",
            },
            toolbar: {
              display: "test",
              position: "below",
              style: "fixed",
            },
          },
          routes: undefined,
        };
        const propsError = checkProps(LayoutBodyComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
  describe("Have props note when style is not fixed", () => {
    let expectedProps: Object;
    beforeEach(() => {
      expectedProps = {
        toolbarTheme: undefined,
        user: undefined,
        dispatch: undefined,
        navbarTheme: undefined,
        navbar: "",
        folded: "",
        foldedAndClosed: false,
        foldedAndOpened: false,
        children: "",
        config: {
          navbar: {
            display: "test",
            position: "right",
          },
          footer: {
            display: "test",
            position: "above",
            style: "test",
          },
          leftSidePanel: {
            display: "test",
          },
          toolbar: {
            display: "test",
            position: "below",
            style: "test",
          },
        },
        routes: undefined,
      };
      wrapper = setUp(expectedProps);
    });

    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          toolbarTheme: undefined,
          user: undefined,
          dispatch: undefined,
          navbarTheme: undefined,
          navbar: "",
          folded: "",
          foldedAndClosed: false,
          foldedAndOpened: false,
          children: "",
          config: {
            navbar: {
              display: "test",
              position: "right",
            },
            footer: {
              display: "test",
            },
            leftSidePanel: {
              display: "test",
            },
            toolbar: {
              display: "test",
              position: "below",
              style: "fixed",
            },
          },
          routes: undefined,
        };
        const propsError = checkProps(LayoutBodyComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
