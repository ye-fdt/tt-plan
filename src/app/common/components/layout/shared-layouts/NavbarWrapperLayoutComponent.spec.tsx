import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAtrr, checkProps } from "app/utils/automatisationTest";
import NavbarWrapperLayoutComponent from "./NavbarWrapperLayoutComponent";
import { User } from "app/types/user";
configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<NavbarWrapperLayoutComponent {...props} />);
  return component;
};
const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};
jest.mock("app/styles/navbarWrapperLayout.style.ts", () => ({
  useNavbarWrapperStyles: jest.fn().mockReturnValue({
    wrapper: "mock-wrapper",
    wrapperFolded: "mock-wrapperFolded",
    navbar: "mock-navbar",
    left: "mock-left",
    right: "mock-right",
    folded: "mock-folded",
    foldedAndOpened: "mock-foldedAndOpened",
    navbarContent: "mock-navbarContent",
    foldedAndClosed: "mock-foldedAndClosed",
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

  describe("Have props ", () => {
    let wrapper: ShallowWrapper;
    let expectedProps: Object;
    let mockFunc: jest.Mock;
    beforeEach(() => {
      mockFunc = jest.fn();
      expectedProps = {
        config: {
          navbar: {
            display: "test",
            position: "left",
          },
          toolbar: {
            display: undefined,
          },
        },
        dispatch: "test",
        navbarTheme: {
          theme: {
            breakpoints: {
              up: "",
            },
          },
        },
        navbar: {
          mobileOpen: "test",
        },
        folded: "test",
        foldedAndClosed: true,
        foldedAndOpened: false,
        user,
      };
      wrapper = setUp(expectedProps);
    });

    it("Should render the theme", () => {
      const component = findByTestAtrr(wrapper, "theme");
      expect(component).toHaveLength(1);
    });
    it("Should emit callback on click event to load more notes", () => {
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(0);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          config: {
            navbar: {
              display: "test",
              position: "left",
            },
          },
          dispatch: "test",
          navbarTheme: {
            theme: {
              breakpoints: {
                up: "",
              },
            },
          },
          navbar: {
            mobileOpen: "test",
          },
          folded: "test",
          foldedAndClosed: true,
          foldedAndOpened: false,
          user,
        };
        const propsError = checkProps(
          NavbarWrapperLayoutComponent,
          expectedProps
        );
        expect(propsError).toBeUndefined();
      });
    });
  });
});
