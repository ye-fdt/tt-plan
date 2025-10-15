import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps, findByTestAtrr } from "app/utils/automatisationTest";
import UserMenuComponent from "./UserMenuComponent";
import { User } from "app/types/user";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<UserMenuComponent {...props} />);
  return component;
};
interface FuseUser extends User {
  photoURL?: string;
}
const user: FuseUser = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xxx@email.com",
  photoURL: "test",
  roles: ["ROLE_EMPLOYEE"],
};
const userWithMissingInfo: FuseUser = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  email: "xxx@email.com",
  photoURL: undefined,
  roles: ["test"],
};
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
        dispatch: "test",
        user,
        userMenu: null,
        userMenuClick: mockFunc,
        userMenuClose: mockFunc,
        flagMenu: null,
        flagMenuClick: mockFunc,
        flagMenuClose: mockFunc,
        handleClick: mockFunc,
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to show more details", () => {
      const button = findByTestAtrr(wrapper, "menu");
      button.simulate("click");
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(1);
    });
    it("Should emit callback on click event to show more details", () => {
      const button = findByTestAtrr(wrapper, "en");
      button.simulate("click");
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(1);
    });

    it("Should emit callback on click event to show more details", () => {
      const button = findByTestAtrr(wrapper, "fr");
      button.simulate("click");
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(1);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          dispatch: "test",
          user,
          userMenu: null,
          userMenuClick: mockFunc,
          userMenuClose: mockFunc,
          flagMenu: null,
          flagMenuClick: mockFunc,
          flagMenuClose: mockFunc,
          handleClick: mockFunc,
        };
        const propsError = checkProps(UserMenuComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
  describe("Have props userWithMissingInfo", () => {
    let wrapper: ShallowWrapper;
    let expectedProps: Object;
    let mockFunc: jest.Mock;
    beforeEach(() => {
      mockFunc = jest.fn();
      expectedProps = {
        dispatch: "test",
        user: userWithMissingInfo,
        userMenu: null,
        userMenuClick: mockFunc,
        userMenuClose: mockFunc,
        flagMenu: null,
        flagMenuClick: mockFunc,
        flagMenuClose: mockFunc,
        handleClick: mockFunc,
      };
      wrapper = setUp(expectedProps);
    });

    it("Should emit callback on click event to show more details", () => {
      const button = findByTestAtrr(wrapper, "menu_item");
      button.simulate("click");
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(0);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          dispatch: "test",
          user: userWithMissingInfo,
          userMenu: null,
          userMenuClick: mockFunc,
          userMenuClose: mockFunc,
          flagMenu: null,
          flagMenuClick: mockFunc,
          flagMenuClose: mockFunc,
          handleClick: mockFunc,
        };
        const propsError = checkProps(UserMenuComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
