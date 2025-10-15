import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { maxDeskService } from "app/services";
import { Action } from "app/types/store";
import { MaxDesk } from "app/types/maxDesk";

export const LOAD_MAX_DESK_START = "LOAD_MAX_DESK_START";
export const LOAD_MAX_DESK_SUCCESS = "LOAD_MAX_DESK_SUCCESS";
export const LOAD_MAX_DESK_FAILURE = "LOAD_MAX_DESK_FAILURE";

export const UPDATE_MAX_DESK_START = "UPDATE_MAX_DESK_START";
export const UPDATE_MAX_DESK_SUCCESS = "UPDATE_MAX_DESK_SUCCESS";
export const UPDATE_MAX_DESK_FAILURE = "UPDATE_MAX_DESK_FAILURE";

/**
 * load max desk action
 *
 * @param data
 * @returns {Function}
 */
export function loadMaxDesk(): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_MAX_DESK_START });
    await maxDeskService
      .getMaxDesk()
      .then((desk: MaxDesk) => {
        dispatch({
          type: LOAD_MAX_DESK_SUCCESS,
          payload: desk,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_MAX_DESK_FAILURE, payload: error });
      });
  };
}

/**
 * Update max desk number
 *
 * @param data
 * @returns
 */
export function updateMaxDesk(data: MaxDesk): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_MAX_DESK_START });
    await maxDeskService
      .putMaxDesk(data)
      .then((team) => {
        dispatch({
          type: UPDATE_MAX_DESK_SUCCESS,
          payload: team,
        });
        dispatch(
          showMessage({
            message: i18n.t("plan.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("plan.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_MAX_DESK_FAILURE, payload: error });
      });
  };
}
