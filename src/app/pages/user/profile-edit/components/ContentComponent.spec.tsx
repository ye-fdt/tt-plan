import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps } from "app/utils/automatisationTest";
import ContentComponent from "./ContentComponent";
import { ProfileForm } from "app/types/user";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<ContentComponent {...props} />);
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
        const propsError = checkProps(ContentComponent, expectedProps);
        expect(propsError).toBeUndefined();
      });
    });
  });
});
