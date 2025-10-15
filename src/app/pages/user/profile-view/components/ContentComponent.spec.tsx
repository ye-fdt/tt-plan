import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps } from "app/utils/automatisationTest";
import ContentComponent from "./ContentComponent";
import { User } from "app/types/user";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<ContentComponent {...props} />);
  return component;
};
const user: User = {
  id: "0",
  firstname: "",
  lastname: "",
  email: "",
  roles: [],
};
describe("Render Content Component", () => {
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
        const propsError = checkProps(ContentComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
