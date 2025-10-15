import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { Action } from "app/types/store";
import { FilterSearch } from "app/types/api";
import requestService from "app/services/requestService";
import {
  RequestTypeResponseApi,
  EditRequestForm,
  AddRequestForm,
} from "app/types/request";

/**
 * Define request action types
 */
export const LOAD_REQUESTS_START = "LOAD_REQUESTS_START";
export const LOAD_REQUESTS_SUCCESS = "LOAD_REQUESTS_SUCCESS";
export const LOAD_REQUESTS_FAILURE = "LOAD_REQUESTS_FAILURE";

export const LOAD_REQUESTS_BY_CONNECTED_USER_START =
  "LOAD_REQUESTS_BY_CONNECTED_USER_START";
export const LOAD_REQUESTS_BY_CONNECTED_USER_SUCCESS =
  "LOAD_REQUESTS_BY_CONNECTED_USER_SUCCESS";
export const LOAD_REQUESTS_BY_CONNECTED_USER_FAILURE =
  "LOAD_REQUESTS_BY_CONNECTED_USER_FAILURE";

export const LOAD_REQUESTS_BY_TEAM_START = "LOAD_REQUESTS_BY_TEAM_START";
export const LOAD_REQUESTS_BY_TEAM_SUCCESS = "LOAD_REQUESTS_BY_TEAM_SUCCESS";
export const LOAD_REQUESTS_BY_TEAM_FAILURE = "LOAD_REQUESTS_BY_TEAM_FAILURE";

export const LOAD_REQUESTS_BY_OPS_TEAM_START =
  "LOAD_REQUESTS_BY_OPS_TEAM_START";
export const LOAD_REQUESTS_BY_OPS_TEAM_SUCCESS =
  "LOAD_REQUESTS_BY_OPS_TEAM_SUCCESS";
export const LOAD_REQUESTS_BY_OPS_TEAM_FAILURE =
  "LOAD_REQUESTS_BY_OPS_TEAM_FAILURE";

export const LOAD_NUMBER_PENDING_REQUESTS_START =
  "LOAD_NUMBER_PENDING_REQUESTS_START";
export const LOAD_NUMBER_PENDING_REQUESTS_SUCCESS =
  "LOAD_NUMBER_PENDING_REQUESTS_SUCCESS";
export const LOAD_NUMBER_PENDING_REQUESTS_FAILURE =
  "LOAD_NUMBER_PENDING_REQUESTS_FAILURE";

export const LOAD_REQUEST_BY_ID_START = "LOAD_REQUEST_BY_ID_START";
export const LOAD_REQUEST_BY_ID_SUCCESS = "LOAD_REQUEST_BY_ID_SUCCESS";
export const LOAD_REQUEST_BY_ID_FAILURE = "LOAD_REQUEST_BY_ID_FAILURE";

export const ADD_REQUEST_START = "ADD_REQUEST_START";
export const ADD_REQUEST_SUCCESS = "ADD_REQUEST_SUCCESS";
export const ADD_REQUEST_FAILURE = "ADD_REQUEST_FAILURE";

export const UPDATE_REQUEST_START = "UPDATE_REQUEST_START";
export const UPDATE_REQUEST_SUCCESS = "UPDATE_REQUEST_SUCCESS";
export const UPDATE_REQUEST_FAILURE = "UPDATE_REQUEST_FAILURE";

export const DELETE_REQUEST_START = "DELETE_REQUEST_START";
export const DELETE_REQUEST_SUCCESS = "DELETE_REQUEST_SUCCESS";
export const DELETE_REQUEST_FAILURE = "DELETE_REQUEST_FAILURE";

/**
 * load all requests action
 *
 * @param data
 * @returns {Function}
 */
export function loadRequests(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_REQUESTS_START });
    await requestService
      .getRequests(data)
      .then((requests: RequestTypeResponseApi) => {
        dispatch({
          type: LOAD_REQUESTS_SUCCESS,
          payload: requests,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_REQUESTS_FAILURE, payload: error });
      });
  };
}

/**
 * load requests by connected user
 * @param data
 * @returns
 */
export function loadRequestsCreatedByConnectedUser(
  data: FilterSearch
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_REQUESTS_BY_CONNECTED_USER_START });
    await requestService
      .getRequestsCreatedByConnectedUser(data)
      .then((requests: RequestTypeResponseApi) => {
        dispatch({
          type: LOAD_REQUESTS_BY_CONNECTED_USER_SUCCESS,
          payload: requests,
        });
      })
      .catch((error) => {
        dispatch({
          type: LOAD_REQUESTS_BY_CONNECTED_USER_FAILURE,
          payload: error,
        });
      });
  };
}

/**
 * load requests by team id
 * @param data
 * @returns
 */
export function loadRequestsCreatedByTheSameTeam(
  data: FilterSearch
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_REQUESTS_BY_TEAM_START });
    await requestService
      .loadRequestsCreatedByTheSameTeam(data)
      .then((requests: RequestTypeResponseApi) => {
        dispatch({
          type: LOAD_REQUESTS_BY_TEAM_SUCCESS,
          payload: requests,
        });
      })
      .catch((error) => {
        dispatch({
          type: LOAD_REQUESTS_BY_TEAM_FAILURE,
          payload: error,
        });
      });
  };
}

/**
 * load requests by team id
 * @param data
 * @returns
 */
export function loadRequestsByOPSTeam(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_REQUESTS_BY_OPS_TEAM_START });
    await requestService
      .loadRequestsCreatedByOPSTeam(data)
      .then((requests: RequestTypeResponseApi) => {
        dispatch({
          type: LOAD_REQUESTS_BY_OPS_TEAM_SUCCESS,
          payload: requests,
        });
      })
      .catch((error) => {
        dispatch({
          type: LOAD_REQUESTS_BY_OPS_TEAM_FAILURE,
          payload: error,
        });
      });
  };
}
export function loadNumberPendingRequest(): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_NUMBER_PENDING_REQUESTS_START });
    await requestService
      .getNumberPendingRequest()
      .then((requests: number) => {
        dispatch({
          type: LOAD_NUMBER_PENDING_REQUESTS_SUCCESS,
          payload: requests,
        });
      })
      .catch((error) => {
        dispatch({
          type: LOAD_NUMBER_PENDING_REQUESTS_FAILURE,
          payload: error,
        });
      });
  };
}

/**
 * load request by id
 *
 * @param id
 * @returns
 * to do TRADUCTION
 */
export function loadRequestById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_REQUEST_BY_ID_START });
    await requestService
      .loadRequestById(id)
      .then((response) => {
        dispatch({
          type: LOAD_REQUESTS_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_REQUEST_BY_ID_FAILURE, payload: error });
        dispatch(
          showMessage({
            message: i18n.t("listRequest.alert.errorGetById"),
            variant: "error",
          })
        );
      });
  };
}

/**
 * add room action creator
 *
 * @param {Request} requestModel
 * @returns {Dispatch<Function>}
 */
export function addRequest(requestModel: AddRequestForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: ADD_REQUEST_START,
      payload: requestModel,
    });
    await requestService
      .addRequest(requestModel)
      .then(() => {
        dispatch({
          type: ADD_REQUEST_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("plan.alertRequest.success"),
            variant: "success",
          })
        );
        dispatch(loadNumberPendingRequest());
        history.push({ pathname: "/requests" });
      })
      .catch((error) => {
        dispatch(showMessage({ message: error, variant: "error" }));
        dispatch({ type: ADD_REQUEST_FAILURE, payload: error });
      });
  };
}

/**
 * update request
 *
 * @param requestModel
 * @returns
 * TO DO traduction
 */
export function updateRequest(
  requestModel: EditRequestForm
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_REQUEST_START });
    await requestService
      .putRequest(requestModel)
      .then((request) => {
        dispatch(loadNumberPendingRequest());
        history.push({
          pathname: "/requests",
        });
        dispatch({
          type: UPDATE_REQUEST_SUCCESS,
          payload: request,
        });

        dispatch(
          showMessage({
            message: i18n.t("listRequest.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: error,
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_REQUEST_FAILURE, payload: error });
      });
  };
}

/**
 * Delete request action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteRequest(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_REQUEST_START });
    await requestService
      .deleteRequest(id.split(";")[0])
      .then(() => {
        dispatch(
          loadRequests({
            page: 0,
            limit: 0,
            filters: {
              name: "",
              roles: "",
              teamId: "",
            },
          })
        );
        dispatch(loadNumberPendingRequest());
        history.push({
          pathname: "/requests",
        });
        dispatch({
          type: DELETE_REQUEST_SUCCESS,
          payload: id.split(";")[0],
        });
        dispatch(
          showMessage({
            message: i18n.t("listRequest.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_REQUEST_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("listRequest.alert.errorDelete"),
              variant: "error",
            })
          );
        } else {
          dispatch(
            showMessage({
              message: errorMessage,
              variant: "error",
            })
          );
        }
      });
  };
}
