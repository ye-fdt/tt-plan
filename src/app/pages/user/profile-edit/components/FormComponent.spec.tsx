import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps, findByTestAtrr } from "app/utils/automatisationTest";
import { ProfileForm } from "app/types/user";
import FormComponent from "./FormComponent";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<FormComponent {...props} />);
  return component;
};
const form: ProfileForm = {
  id: "0",
  firstname: "test",
  lastname: "test",
  roles: ["ROLES_EMPLOYEE"],
  email: "xxx@email.com",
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
        disableButton: mockFunc,
        enableButton: mockFunc,
        onSubmit: mockFunc,
        canSubmit: false,
        form,
      };
      wrapper = setUp(expectedProps);
    });
    it("Should emit callback on click event to show more details", () => {
      const button = findByTestAtrr(wrapper, "cancel");
      button.simulate("click");
      const callback = mockFunc.mock.calls.length;
      expect(callback).toBe(0);
    });
    describe("Checking PropTypes", () => {
      const mockFunc = jest.fn();

      it("Should NOT throw a warning", () => {
        expectedProps = {
          disableButton: mockFunc,
          enableButton: mockFunc,
          onSubmit: mockFunc,
          canSubmit: false,
          form,
        };
        const propsError = checkProps(FormComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
