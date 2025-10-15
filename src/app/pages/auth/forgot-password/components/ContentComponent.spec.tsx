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
  email: "xx@email.com",
  roles: ["ROLE_EMPLOYEE"],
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
    let mockFunc: jest.Mock;
    beforeEach(() => {
      mockFunc = jest.fn();
      expectedProps = {
        form: user,
        disableButton: mockFunc,
        enableButton: mockFunc,
        onSubmit: mockFunc,
        canSubmit: false,
        handleChange: mockFunc,
      };
      wrapper = setUp(expectedProps);
    });

    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
          form: user,
          disableButton: mockFunc,
          enableButton: mockFunc,
          onSubmit: mockFunc,
          canSubmit: false,
          handleChange: mockFunc,
        };
        const propsError = checkProps(ContentComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
