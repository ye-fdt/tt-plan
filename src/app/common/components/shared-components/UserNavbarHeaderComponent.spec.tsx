import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps, findByTestAtrr } from "app/utils/automatisationTest";
import { User } from "app/types/user";
import UserNavbarHeaderComponent from "./UserNavbarHeaderComponent";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<UserNavbarHeaderComponent {...props} />);
  return component;
};
interface FuseUser extends User {
  photoURL?: string;
}
const user: FuseUser = {
  firstname: "xxx",
  lastname: "xxx",
  id: "1",
  photoURL: "test",
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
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
    beforeEach(() => {
      expectedProps = {
        user,
        classes: {
          avatar: "avatar",
        },
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to show more details", () => {
      const callback = findByTestAtrr(wrapper, "appBar");
      expect(callback).toHaveLength(1);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          user,
          classes: {
            avatar: "avatar",
          },
        };
        const propsError = checkProps(UserNavbarHeaderComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
  describe("Have props an photoUrl is undefined ", () => {
    let wrapper: ShallowWrapper;
    let expectedProps: Object;
    beforeEach(() => {
      expectedProps = {
        user: {
          photoURL: null,
        },
        classes: {
          avatar: "avatar",
        },
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to show more details", () => {
      const callback = findByTestAtrr(wrapper, "appBar");
      expect(callback).toHaveLength(1);
    });
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          user: {
            photoURL: null,
          },
          classes: {
            avatar: "avatar",
          },
        };
        const propsError = checkProps(UserNavbarHeaderComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
