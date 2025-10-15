import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import { checkProps } from "app/utils/automatisationTest";
import Adapter from "enzyme-adapter-react-16";

import { User } from "app/types/user";
import HeaderEditComponent from "./HeaderComponent";

const setUp = (props?: any) => {
  const component = shallow(<HeaderEditComponent {...props} />);
  return component;
};
configure({ adapter: new Adapter() });
const user: User = {
  id: "0",
  firstname: "",
  lastname: "",
  email: "",
  roles: [],
};
describe("Header Component", () => {
  let wrapper: ShallowWrapper;
  beforeEach(() => {
    wrapper = setUp();
  });
  it("Should render container without crashing", () => {
    expect(wrapper.exists()).toBe(true);
  });
  describe("Have props note", () => {
    let expectedProps: Object;
    beforeEach(() => {
      expectedProps = {
        user,
      };
      wrapper = setUp(expectedProps);
    });

    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          user,
        };
        const propsError = checkProps(HeaderEditComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
