import React from 'react'
import { shallow, configure, ShallowWrapper } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { checkProps } from 'app/utils/automatisationTest'
import TextEditor from './TextEditor'


configure({ adapter: new Adapter() })

const setUp = (props?: any) => {
  const component = shallow(<TextEditor {...props} />)
  return component
}


describe('Render TextEditor Component', () => {
  let wrapper: ShallowWrapper
  beforeEach(() => {
    wrapper = setUp()
  })
  it('Should render container without crashing', () => {
    expect(wrapper.exists()).toBe(true)
  })
  describe('Have props note', () => {
    let expectedProps: Object
    let mockFunc: jest.Mock
    beforeEach(() => {
      mockFunc = jest.fn()
      expectedProps = {
        readOnly: false,
        value: 'test',
        name: 'test',
        onChange: mockFunc,
        label: 'test',
        type:'test'
      }
      wrapper = setUp(expectedProps)
    })

    describe('Checking PropTypes', () => {
      const mockFunc = jest.fn()
      it('Should NOT throw a warning', () => {
        expectedProps = {
            readOnly: false,
            value: 'test',
            name: 'test',
            onChange: mockFunc,
            label: 'test',
            type:'test'
          }
        const propsError = checkProps(TextEditor, expectedProps)
        expect(propsError).toBeUndefined()
      })
    })
  })
})
