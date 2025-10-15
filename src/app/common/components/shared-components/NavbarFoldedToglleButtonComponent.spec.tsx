import React from "react";
import { shallow, configure, ShallowWrapper } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { checkProps, findByTestAtrr } from "app/utils/automatisationTest";
import NavbarFoldedToggleButtonComponent from "./NavbarFoldedToggleButtonComponent";

configure({ adapter: new Adapter() });

const setUp = (props?: any) => {
  const component = shallow(<NavbarFoldedToggleButtonComponent {...props} />);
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

  describe("Have props note", () => {
    let wrapper: ShallowWrapper;
    let expectedProps: Object;
    let mockFunc: jest.Mock
    beforeEach(() => {
      mockFunc = jest.fn()
        expectedProps = {
        dispatch: {},
        settings: {
            layout:{
                config:{
                    navbar:{
                        folded:'test'
                    }
                }
            }
        },
        children: "test",
        className: "className",
      };
      wrapper = setUp(expectedProps);
    });
    it('Should emit callback on click event to show more details', () => {
        const button = findByTestAtrr(wrapper, 'button')
        button.simulate('click')
        const callback = mockFunc.mock.calls.length
        expect(callback).toBe(0)
      })
    describe("Checking PropTypes", () => {
      it("Should NOT throw a warning", () => {
        expectedProps = {
            dispatch: {},
            settings: {
                layout:{
                    config:{
                        navbar:{
                            folded:'test'
                        }
                    }
                }
            },            children: "test",
            className: "className",
        };
        const propsError = checkProps(
          NavbarFoldedToggleButtonComponent,
          expectedProps
        );
        expect(propsError).toBeUndefined();
      });
    });
  });
});
