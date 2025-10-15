import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { Action } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  ReservationAddUpdateType,
  ReservationType,
} from "app/types/reservation";
import reservationService from "app/services/reservationService";

/**
 * Define reservation action types
 */
export const LOAD_RESERVATIONS_START = "LOAD_RESERVATIONS_START";
export const LOAD_RESERVATIONS_SUCCESS = "LOAD_RESERVATIONS_SUCCESS";
export const LOAD_RESERVATIONS_FAILURE = "LOAD_RESERVATIONS_FAILURE";

export const LOAD_RESERVATION_BY_ID_START = "LOAD_RESERVATION_BY_ID_START";
export const LOAD_RESERVATION_BY_ID_SUCCESS = "LOAD_RESERVATION_BY_ID_SUCCESS";
export const LOAD_RESERVATION_BY_ID_FAILURE = "LOAD_RESERVATION_BY_ID_FAILURE";

export const ADD_RESERVATION_START = "ADD_RESERVATION_START";
export const ADD_RESERVATION_SUCCESS = "ADD_RESERVATION_SUCCESS";
export const ADD_RESERVATION_FAILURE = "ADD_RESERVATION_FAILURE";

export const UPDATE_RESERVATION_START = "UPDATE_RESERVATION_START";
export const UPDATE_RESERVATION_SUCCESS = "UPDATE_RESERVATION_SUCCESS";
export const UPDATE_RESERVATION_FAILURE = "UPDATE_RESERVATION_FAILURE";

export const DELETE_RESERVATION_START = "DELETE_RESERVATION_START";
export const DELETE_RESERVATION_SUCCESS = "DELETE_RESERVATION_SUCCESS";
export const DELETE_RESERVATION_FAILURE = "DELETE_RESERVATION_FAILURE";

/**
 * load all reservations action
 *
 * @param data
 * @returns {Function}
 */
export function loadReservations(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_RESERVATIONS_START });
    await reservationService
      .getReservations(data)
      .then((reservations: ReservationType[]) => {
        dispatch({
          type: LOAD_RESERVATIONS_SUCCESS,
          payload: reservations,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_RESERVATIONS_FAILURE, payload: error });
      });
  };
}

/**
 * load reservation by id
 *
 * @param id
 * @returns
 */
export function loadReservationById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_RESERVATION_BY_ID_START });
    await reservationService
      .loadReservationById(id)
      .then((response) => {
        dispatch({
          type: LOAD_RESERVATION_BY_ID_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_RESERVATION_BY_ID_FAILURE, payload: error });
        dispatch(showMessage({ message: "Cannot get reservation by id" }));
      });
  };
}

/**
 * add reservation action creator
 *
 * @param {ReservationAddUpdateType} data
 * @returns {Dispatch<Function>}
 * TO DO TRADUCTION
 */
export function addReservation(
  data: ReservationAddUpdateType
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: ADD_RESERVATION_START,
      payload: data,
    });
    await reservationService
      .addReservation(data)
      .then(() => {
        dispatch(
          {
            type: ADD_RESERVATION_SUCCESS,
          },
          dispatch(
            showMessage({
              message: i18n.t("reservation.alert.successAdd"),
              variant: "success",
            })
          )
        );
        history.push({ pathname: `/reservations-calender` });
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: error,
            variant: "error",
          })
        );
        dispatch({ type: ADD_RESERVATION_FAILURE, payload: error });
      });
  };
}

/**
 * update reservation
 *
 * @param data
 * @returns
 */
export function updateReservation(
  data: ReservationAddUpdateType
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_RESERVATION_START });
    await reservationService
      .putReservation(data)
      .then((reservation) => {
        dispatch({
          type: UPDATE_RESERVATION_SUCCESS,
          payload: reservation,
        });
        history.push({
          pathname: `/reservations-calender`,
        });
        dispatch(
          showMessage({
            message: i18n.t("reservation.alert.successEdit"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("reservation.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_RESERVATION_FAILURE, payload: error });
      });
  };
}

/**
 * Delete reservation action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteReservation(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_RESERVATION_START });
    await reservationService
      .deleteReservation(id.split(";")[0])
      .then(() => {
        dispatch(
          loadReservations({
            page: 0,
            limit: 0,
            filters: {
              name: "",
              roles: "",
              teamId: "",
            },
          })
        );
        dispatch({
          type: DELETE_RESERVATION_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("reservation.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_RESERVATION_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("reservation.alert.error"),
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
