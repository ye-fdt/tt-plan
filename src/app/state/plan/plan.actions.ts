import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import { planService } from "app/services";
import { Action, State } from "app/types/store";
import { t } from "i18next";
import { Plan } from "app/types/plan";
import { FilterSearch } from "app/types/api";

/**
 * Define plan action types
 */
export const LOAD_PLANS_START = "LOAD_PLANS_START";
export const LOAD_PLANS_SUCCESS = "LOAD_PLANS_SUCCESS";
export const LOAD_PLANS_FAILURE = "LOAD_PLANS_FAILURE";

export const LOAD_LAUNCHED_PLAN_START = "LOAD_LAUNCHED_PLAN_START";
export const LOAD_LAUNCHED_PLAN_SUCCESS = "LOAD_LAUNCHED_PLAN_SUCCESS";
export const LOAD_LAUNCHED_PLAN_FAILURE = "LOAD_LAUNCHED_PLAN_FAILURE";

/**
 * load all plans action
 *
 * @param data
 * @returns {Function}
 */
export function loadPlans(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_PLANS_START });
    await planService
      .getPlans(data)
      .then((plans: Plan[]) => {
        dispatch({
          type: LOAD_PLANS_SUCCESS,
          payload: plans,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_PLANS_FAILURE, payload: error });
      });
  };
}

/**
 * launched Plans
 *
 * @param id
 * @returns
 * to do traduction
 */
export function launchedPlans(): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_LAUNCHED_PLAN_START });
    await planService
      .launchedPlans()
      .then(() => {
        dispatch({
          type: LOAD_LAUNCHED_PLAN_SUCCESS,
        });
        dispatch(loadPlans({}));
        showMessage({
          message: "Plans launched with success",
          variant: "success",
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_LAUNCHED_PLAN_FAILURE, payload: error });
        dispatch(
          showMessage({
            message: "Problem with script please try another Time",
          })
        );
      });
  };
}
