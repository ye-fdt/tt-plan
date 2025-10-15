import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { roomService } from "app/services";
import { Action } from "app/types/store";
import { AddRoomForm, EditRoomForm, RoomTypeResponseApi } from "app/types/room";
import { FilterSearch } from "app/types/api";

/**
 * Define room action types
 */
export const LOAD_ROOMS_START = "LOAD_ROOMS_START";
export const LOAD_ROOMS_SUCCESS = "LOAD_ROOMS_SUCCESS";
export const LOAD_ROOMS_FAILURE = "LOAD_ROOMS_FAILURE";

export const LOAD_ROOM_BY_ID_START = "LOAD_ROOM_BY_ID_START";
export const LOAD_ROOM_BY_ID_SUCCESS = "LOAD_ROOM_BY_ID_SUCCESS";
export const LOAD_ROOM_BY_ID_FAILURE = "LOAD_ROOM_BY_ID_FAILURE";

export const ADD_ROOM_START = "ADD_ROOM_START";
export const ADD_ROOM_SUCCESS = "ADD_ROOM_SUCCESS";
export const ADD_ROOM_FAILURE = "ADD_ROOM_FAILURE";

export const UPDATE_ROOM_START = "UPDATE_ROOM_START";
export const UPDATE_ROOM_SUCCESS = "UPDATE_ROOM_SUCCESS";
export const UPDATE_ROOM_FAILURE = "UPDATE_ROOM_FAILURE";

export const DELETE_ROOM_START = "DELETE_ROOM_START";
export const DELETE_ROOM_SUCCESS = "DELETE_ROOM_SUCCESS";
export const DELETE_ROOM_FAILURE = "DELETE_ROOM_FAILURE";

/**
 * load all rooms action
 *
 * @param data
 * @returns {Function}
 */
export function loadRooms(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_ROOMS_START });
    await roomService
      .getRooms(data)
      .then((rooms: RoomTypeResponseApi) => {
        dispatch({
          type: LOAD_ROOMS_SUCCESS,
          payload: rooms,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_ROOMS_FAILURE, payload: error });
      });
  };
}

/**
 * load room by id
 *
 * @param id
 * @returns
 * to do TRADUCTION
 */
export function loadRoomById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_ROOM_BY_ID_START });
    await roomService
      .loadRoomById(id)
      .then((response) => {
        dispatch({
          type: LOAD_ROOMS_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_ROOM_BY_ID_FAILURE, payload: error });
        dispatch(showMessage({ message: "Cannot get room by id" }));
      });
  };
}

/**
 * add room action creator
 *
 * @param {AddRoomForm} roomModel
 * @returns {Dispatch<Function>}
 * TO DO TRADUCTION
 */
export function addRoom(roomModel: AddRoomForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: ADD_ROOM_START,
      payload: roomModel,
    });
    await roomService
      .addRoom(roomModel)
      .then(() => {
        dispatch({
          type: ADD_ROOM_SUCCESS,
        });
        history.push({ pathname: "/rooms" });
        dispatch(
          showMessage({
            message: i18n.t("roomAdd.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: ADD_ROOM_FAILURE, payload: error });
      });
  };
}

/**
 * update room
 *
 * @param roomModel
 * @returns
 */
export function updateRoom(roomModel: EditRoomForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_ROOM_START });
    await roomService
      .putRoom(roomModel)
      .then((team) => {
        dispatch({
          type: UPDATE_ROOM_SUCCESS,
          payload: team,
        });
        history.push({
          pathname: "/rooms",
        });
        dispatch(
          showMessage({
            message: i18n.t("listRoom.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("listRoom.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_ROOM_FAILURE, payload: error });
      });
  };
}

/**
 * Delete room action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteRoom(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_ROOM_START });
    await roomService
      .deleteRoom(id.split(";")[0])
      .then(() => {
        dispatch(
          loadRooms({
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
          type: DELETE_ROOM_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("listRoom.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_ROOM_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("listRoom.alert.errorDelete"),
              variant: "success",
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
