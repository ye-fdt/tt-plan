import axios from "axios";

import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";
import { Plan } from "app/types/plan";

/**
 * Define Plan service
 */
const planService = {
  /**
   * get all plans
   *
   * @param {FilterSearch} data
   * @returns {Promise<Plan| null>}
   */
  getPlans: (data: FilterSearch): Promise<Plan[] | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/plans`,
            expand: "user,team",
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
   * launched new plans
   *
   * @param {FilterSearch} data
   * @returns {Promise<any>}
   */
  launchedPlans: (): Promise<any> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/plan/command`,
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
};

/**
 * Export plan service
 */
export default planService;
