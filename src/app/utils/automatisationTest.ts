import checkPropTypes from 'check-prop-types'
import { ShallowWrapper } from 'enzyme'
import moxios from 'moxios'

/**
 * Validate prop types
 *
 * @param {any} component
 * @param {Object} expectedProps
 * @returns {boolean}
 */
export const checkProps = (component: any, expectedProps: Object): boolean => {
  const propsErr = checkPropTypes(component.propTypes, expectedProps, 'props', component.name)
  return propsErr
}

/**
 * Find element into component
 *
 * @param {ShallowWrapper} component
 * @param {string} attr
 * @returns {ShallowWrapper}
 */
export const findByTestAtrr = (component: ShallowWrapper, attr: string): ShallowWrapper => {
  const wrapper = component.find(`[data-test='${attr}']`)
  return wrapper
}

/**
 * Mock api response
 *
 * @param {Object} expectedResponse
 * @returns {void}
 */
export const mockApiResponse = (expectedResponse?: Object): void => {
  moxios.wait(() => {
    const request = moxios.requests.mostRecent()
    request.respondWith({
      status: 200,
      response: expectedResponse,
    })
  })
}
