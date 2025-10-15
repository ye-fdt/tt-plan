import React from 'react'
import { shallow, configure, ShallowWrapper } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { checkProps } from 'app/utils/automatisationTest'
import LogoComponent from './LogoComponent'


configure({ adapter: new Adapter() })

const setUp = (props?: any) => {
  const component = shallow(<LogoComponent {...props} />)
  return component
}




describe('Render Content Component', () => {
  let wrapper: ShallowWrapper
  beforeEach(() => {
    wrapper = setUp()
  })
  it('Should render component without crashing', () => {
    expect(wrapper.exists()).toBe(true)
  })

  describe('Have props note', () => {
    let expectedProps: Object
    beforeEach(() => {
      expectedProps = {
        classes: {
            root: 'ClassValue'
          }      }
      wrapper = setUp(expectedProps)
    })

    describe('Checking PropTypes', () => {

      it('Should NOT throw a warning', () => {
        expectedProps = {
            classes: {
                root: 'ClassValue'
              }        }
        const propsError = checkProps(LogoComponent, expectedProps)
        expect(propsError).toBeUndefined()
      })
    })
  })
})
