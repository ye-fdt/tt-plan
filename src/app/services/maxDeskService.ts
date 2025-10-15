import axios from "axios";

import { queryBuilderFunction } from "app/utils/queryBuilder";
import { MaxDesk } from "app/types/maxDesk";

/**
 * Define max desk service
 */
const maxDeskService = {
  /**
   * get max number desk
   *
   * @returns {Promise<MaxDesk| null>}
   */
  getMaxDesk: (): Promise<MaxDesk | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/maxDeskNumber`,
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Put max desk
   *
   * @param {MaxDesk} data
   * @returns {Promise<MaxDesk | string>}
   */
  putMaxDesk: (data: MaxDesk): Promise<MaxDesk | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/maxDeskNumber/${data.id}`, data)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

export default maxDeskService;
