import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import WelcomeComponent from "./WelcomeComponent";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<WelcomeComponent {...props} />);
  return component;
};

describe("Render Content Component", () => {
  let wrapper: ShallowWrapper;
  beforeEach(() => {
    wrapper = setUp();
  });
  it("Should render component without crashing", () => {
    expect(wrapper.exists()).toBe(true);
  });
});
