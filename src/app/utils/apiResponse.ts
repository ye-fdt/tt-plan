import { AxiosResponse } from 'axios'

/**
 * Normalize data from external api framework
 * @param {AxiosResponse} response
 */
export const normalizeApiData = (response: AxiosResponse) => {
  return response && response.data ? response.data : response
}
