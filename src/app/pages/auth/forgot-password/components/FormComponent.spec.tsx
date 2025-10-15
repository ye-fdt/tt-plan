import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps } from "app/utils/automatisationTest";
import FormComponent from "./FormComponent";
import { User } from "app/types/user";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<FormComponent {...props} />);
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
        loading: true,
        disableButton: mockFunc,
        enableButton: mockFunc,
        onSubmit: mockFunc,
        canSubmit: false,
        form: user,
      };
      wrapper = setUp(expectedProps);
    });

    describe("Checking PropTypes", () => {
      const mockFunc = jest.fn();

      it("Should NOT throw a warning", () => {
        expectedProps = {
          disableButton: mockFunc,
          enableButton: mockFunc,
          onSubmit: mockFunc,
          canSubmit: false,
          loading: true,
        };
        const propsError = checkProps(FormComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
