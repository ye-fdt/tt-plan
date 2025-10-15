import React from 'react'
import { shallow, configure, ShallowWrapper } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { checkProps } from 'app/utils/automatisationTest'
import FormComponent from './FormComponent'
import { Password } from 'app/types/user'


configure({ adapter: new Adapter() })

const setUp = (props?: any) => {
  const component = shallow(<FormComponent {...props} />)
  return component
}

describe('Render Content Component', () => {
  let wrapper: ShallowWrapper
  beforeEach(() => {
    wrapper = setUp()
  })
  it('Should render container without crashing', () => {
    expect(wrapper.exists()).toBe(true)
  })
const form :Password = {
    newPassword: 'test',
    confirmPassword: 'test'
}
  describe('Have props note', () => {
    let expectedProps: Object
    let mockFunc: jest.Mock
    beforeEach(() => {
      mockFunc = jest.fn()
      expectedProps = {
        handleChange: mockFunc,
        canBeSubmitted: mockFunc,
        onSubmit: mockFunc,
        loading: false,
        form
      }
      wrapper = setUp(expectedProps)
    })

    describe('Checking PropTypes', () => {
      const mockFunc = jest.fn()

      it('Should NOT throw a warning', () => {
        expectedProps = {
            handleChange: mockFunc,
            canBeSubmitted: mockFunc,
            onSubmit: mockFunc,
            loading: false,
            form
          }
        const propsError = checkProps(FormComponent, expectedProps)
        expect(propsError).toBeUndefined()
      })
    })
  })
})
