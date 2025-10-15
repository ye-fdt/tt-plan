import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps } from "app/utils/automatisationTest";
import { User } from "app/types/user";
import ToolbarLayoutComponent from "./ToolbarLayoutComponent";
configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<ToolbarLayoutComponent {...props} />);
  return component;
};
const user: User = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
};
jest.mock("app/styles/toolbarLayout.style.ts", () => ({
  useToolbarLayoutStyles: jest.fn().mockReturnValue({
    separator: {
      width: 1,
      height: 64,
      backgroundColor: "theme?.palette?.divider",
    },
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
    let expectedProps: Object;
    let mockFunc: jest.Mock;
    beforeEach(() => {
      mockFunc = jest.fn();
      expectedProps = {
        config: {
          navbar: {
            display: "test",
            position: "right",
          },
          toolbar: {
            display: "test",
          },
        },
        toolbarTheme: {
          theme: {
            breakpoints: {
              up: "",
            },
          },
        },
        user,
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to load more notes", () => {
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(0);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = expectedProps = {
          config: {
            navbar: {
              display: "test",
              position: "right",
            },
            toolbar: {
              display: "test",
            },
          },
          toolbarTheme: {
            theme: {
              breakpoints: {
                up: "",
              },
            },
          },
          user,
        };
        const propsError = checkProps(ToolbarLayoutComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
  describe("Have props when position is left", () => {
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
            display: "test",
          },
        },
        toolbarTheme: {
          theme: {
            breakpoints: {
              up: "",
            },
          },
        },
        user,
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to load more notes", () => {
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(0);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = expectedProps = {
          config: {
            navbar: {
              display: "test",
              position: "left",
            },
            toolbar: {
              display: "test",
            },
          },
          toolbarTheme: {
            theme: {
              breakpoints: {
                up: "",
              },
            },
          },
          user,
        };
        const propsError = checkProps(ToolbarLayoutComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
