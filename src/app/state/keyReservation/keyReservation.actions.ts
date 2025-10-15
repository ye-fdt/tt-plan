import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { Action } from "app/types/store";
import { FilterSearch } from "app/types/api";
import keyReservationService from "app/services/kerReservationService";
import {
  AddEditKeyReservationForm,
  KeyReservationType,
  KeyReservationTypeResponseApi,
} from "app/types/keyReservation";

/**
 * Define reservation action types
 */
export const LOAD_KEY_RESERVATIONS_START = "LOAD_KEY_RESERVATIONS_START";
export const LOAD_KEY_RESERVATIONS_SUCCESS = "LOAD_KEY_RESERVATIONS_SUCCESS";
export const LOAD_KEY_RESERVATIONS_FAILURE = "LOAD_KEY_RESERVATIONS_FAILURE";

export const LOAD_KEY_RESERVATIONS_LAST_7_ITEM_START =
  "LOAD_KEY_RESERVATIONS_LAST_7_ITEM_START";
export const LOAD_KEY_RESERVATIONS_LAST_7_ITEM_SUCCESS =
  "LOAD_KEY_RESERVATIONS_LAST_7_ITEM_SUCCESS";
export const LOAD_KEY_RESERVATIONS_LAST_7_ITEM_FAILURE =
  "LOAD_KEY_RESERVATIONS_LAST_7_ITEM_FAILURE";

export const LOAD_KEY_RESERVATION_BY_ID_START =
  "LOAD_KEY_RESERVATION_BY_ID_START";
export const LOAD_KEY_RESERVATION_BY_ID_SUCCESS =
  "LOAD_KEY_RESERVATION_BY_ID_SUCCESS";
export const LOAD_KEY_RESERVATION_BY_ID_FAILURE =
  "LOAD_KEY_RESERVATION_BY_ID_FAILURE";

export const ADD_KEY_RESERVATION_START = "ADD_KEY_RESERVATION_START";
export const ADD_KEY_RESERVATION_SUCCESS = "ADD_KEY_RESERVATION_SUCCESS";
export const ADD_KEY_RESERVATION_FAILURE = "ADD_KEY_RESERVATION_FAILURE";

export const UPDATE_KEY_RESERVATION_START = "UPDATE_KEY_RESERVATION_START";
export const UPDATE_KEY_RESERVATION_SUCCESS = "UPDATE_KEY_RESERVATION_SUCCESS";
export const UPDATE_KEY_RESERVATION_FAILURE = "UPDATE_KEY_RESERVATION_FAILURE";

export const DELETE_KEY_RESERVATION_START = "DELETE_KEY_RESERVATION_START";
export const DELETE_KEY_RESERVATION_SUCCESS = "DELETE_KEY_RESERVATION_SUCCESS";
export const DELETE_KEY_RESERVATION_FAILURE = "DELETE_KEY_RESERVATION_FAILURE";

/**
 * load all key reservations action
 *
 * @param data
 * @returns {Function}
 */
export function loadKeyReservations(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_KEY_RESERVATIONS_START });
    await keyReservationService
      .getKeyReservations(data)
      .then((reservationsKey: KeyReservationTypeResponseApi) => {
        dispatch({
          type: LOAD_KEY_RESERVATIONS_SUCCESS,
          payload: reservationsKey,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_KEY_RESERVATIONS_FAILURE, payload: error });
      });
  };
}

/**
 * load some key reservations action
 *
 * @param data
 * @returns {Function}
 */
export function loadKeyReservationsForSomeLastDays(): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_KEY_RESERVATIONS_LAST_7_ITEM_START });
    await keyReservationService
      .getKeyReservationsForSomeLastDays()
      .then((reservationKey: KeyReservationType[]) => {
        dispatch({
          type: LOAD_KEY_RESERVATIONS_LAST_7_ITEM_SUCCESS,
          payload: reservationKey,
        });
      })
      .catch((error) => {
        dispatch({
          type: LOAD_KEY_RESERVATIONS_LAST_7_ITEM_FAILURE,
          payload: error,
        });
      });
  };
}

/**
 * load key reservation by id
 *
 * @param id
 * @returns
 */
export function loadKeyReservationById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_KEY_RESERVATION_BY_ID_START });
    await keyReservationService
      .loadKeyReservationById(id)
      .then((response) => {
        dispatch({
          type: LOAD_KEY_RESERVATIONS_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_KEY_RESERVATION_BY_ID_FAILURE, payload: error });
        dispatch(
          showMessage({ message: "Cannot get the key reservation by id" })
        );
      });
  };
}

/**
 * add key reservation action creator
 *
 * @param {AddEditKeyReservationForm} data
 * @returns {Dispatch<Function>}
 * TO DO TRADUCTION
 */
export function addKeyReservation(
  data: AddEditKeyReservationForm
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: ADD_KEY_RESERVATION_START,
      payload: data,
    });
    await keyReservationService
      .addKeyReservation(data)
      .then(() => {
        dispatch(
          {
            type: ADD_KEY_RESERVATION_SUCCESS,
          },
          dispatch(
            showMessage({
              message: i18n.t("reservationKey.alert.successAdd"),
              variant: "success",
            })
          )
        );
        history.push({ pathname: `/key-management` });
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: error,
            variant: "error",
          })
        );
        dispatch({ type: ADD_KEY_RESERVATION_FAILURE, payload: error });
      });
  };
}

/**
 * update key reservation
 *
 * @param data
 * @returns
 */
export function updateKeyReservation(
  data: AddEditKeyReservationForm
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_KEY_RESERVATION_START });
    await keyReservationService
      .putKeyReservation(data)
      .then((reservation) => {
        dispatch({
          type: UPDATE_KEY_RESERVATION_SUCCESS,
          payload: reservation,
        });
        history.push({
          pathname: `/key-management`,
        });
        dispatch(
          showMessage({
            message: i18n.t("reservationKey.alert.successEdit"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("reservationKey.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_KEY_RESERVATION_FAILURE, payload: error });
      });
  };
}

/**
 * Delete key reservation action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteKeyReservation(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_KEY_RESERVATION_START });
    await keyReservationService
      .deleteKeyReservation(id)
      .then(() => {
        dispatch(loadKeyReservationsForSomeLastDays());
        dispatch({
          type: DELETE_KEY_RESERVATION_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("reservationKey.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_KEY_RESERVATION_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("reservationKey.alert.error"),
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
