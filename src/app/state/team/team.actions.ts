import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { teamService } from "app/services";
import { Action } from "app/types/store";
import { AddTeamForm, EditTeamForm, TeamTypeResponseApi } from "app/types/team";
import { FilterSearch } from "app/types/api";

/**
 * Define team action types
 */
export const LOAD_TEAMS_START = "LOAD_TEAMS_START";
export const LOAD_TEAMS_SUCCESS = "LOAD_TEAMS_SUCCESS";
export const LOAD_TEAMS_FAILURE = "LOAD_TEAMS_FAILURE";

export const LOAD_TEAM_BY_ID_START = "LOAD_TEAM_BY_ID_START";
export const LOAD_TEAM_BY_ID_SUCCESS = "LOAD_TEAM_BY_ID_SUCCESS";
export const LOAD_TEAM_BY_ID_FAILURE = "LOAD_TEAM_BY_ID_FAILURE";

export const ADD_TEAM_START = "ADD_TEAM_START";
export const ADD_TEAM_SUCCESS = "ADD_TEAM_SUCCESS";
export const ADD_TEAM_FAILURE = "ADD_TEAM_FAILURE";

export const UPDATE_TEAM_START = "UPDATE_TEAM_START";
export const UPDATE_TEAM_SUCCESS = "UPDATE_TEAM_SUCCESS";
export const UPDATE_TEAM_FAILURE = "UPDATE_TEAM_FAILURE";

export const DELETE_TEAM_START = "DELETE_TEAM_START";
export const DELETE_TEAM_SUCCESS = "DELETE_TEAM_SUCCESS";
export const DELETE_TEAM_FAILURE = "DELETE_TEAM_FAILURE";

/**
 * load all team action
 *
 * @param data
 * @returns {Function}
 */
export function loadTeams(data: FilterSearch): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_TEAMS_START });
    await teamService
      .getTeams(data)
      .then((teams: TeamTypeResponseApi) => {
        dispatch({
          type: LOAD_TEAMS_SUCCESS,
          payload: teams,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_TEAMS_FAILURE, payload: error });
      });
  };
}

/**
 * load team by id
 *
 * @param id
 * @returns
 */
export function loadTeamById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_TEAM_BY_ID_START });
    await teamService
      .loadTeamById(id)
      .then((response) => {
        dispatch({
          type: LOAD_TEAM_BY_ID_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_TEAM_BY_ID_FAILURE, payload: error });
        dispatch(
          showMessage({ message: i18n.t("teamEdit.alert.teamNotFound") })
        );
      });
  };
}

/**
 * add team action creator
 *
 * @param {AddTeamForm} teamModel
 * @returns {Dispatch<Function>}
 * TO DO TRADUCTION
 */
export function addTeam(teamModel: AddTeamForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: ADD_TEAM_START,
      payload: teamModel,
    });
    await teamService
      .addTeam(teamModel)
      .then(() => {
        dispatch(
          {
            type: ADD_TEAM_SUCCESS,
          },
          dispatch(
            showMessage({
              message: i18n.t("teamAdd.alert.success"),
              variant: "success",
            })
          )
        );
        history.push({ pathname: "/teams" });
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("teamAdd.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: ADD_TEAM_FAILURE, payload: error });
      });
  };
}

/**
 * update team by id
 *
 * @param teamModel
 * @returns
 */
export function updateTeam(teamModel: EditTeamForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_TEAM_START });
    await teamService
      .putTeam(teamModel)
      .then((team) => {
        dispatch({
          type: UPDATE_TEAM_SUCCESS,
          payload: team,
        });
        history.push({
          pathname: "/teams",
        });
        dispatch(
          showMessage({
            message: i18n.t("teamEdit.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("teamEdit.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_TEAM_FAILURE, payload: error });
      });
  };
}

/**
 * Delete team action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteTeam(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_TEAM_START });
    await teamService
      .deleteTeam(id.split(";")[0])
      .then(() => {
        dispatch(
          loadTeams({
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
          type: DELETE_TEAM_SUCCESS,
          payload: id.split(";")[0],
        });
        dispatch(
          showMessage({
            message: i18n.t("teamList.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_TEAM_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("teamList.alert.errorDelete"),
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
