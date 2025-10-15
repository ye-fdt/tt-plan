import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as TeamActions from "app/state/team";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  AddTeamForm,
  EditTeamForm,
  Team,
  TeamTypeResponseApi,
} from "app/types/team";

/**
 * Custom hook
 * Manage edit dialog
 */
export const useSubmit = () => {
  const [canSubmit, setCanSubmit] = useState(false);
  return {
    canSubmit,
    setCanSubmit,
  };
};

/**
 * Custom hook
 * Connect to application store
 */
export const useTeams = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load teams
   * @param {any} data
   */
  const loadTeams = (data: FilterSearch) =>
    dispatch(TeamActions.loadTeams(data));

  /**
   * CallBack function
   * Load team by id
   * @param {string} id
   */
  const loadTeamById = (id: string) => dispatch(TeamActions.loadTeamById(id));

  /**
   * CallBack function
   * Add team
   * @param {AddUserForm} teamModel
   */
  const addTeam = (teamModel: AddTeamForm) =>
    dispatch(TeamActions.addTeam(teamModel));

  /**
   * CallBack function
   * Update Team
   * @param {Team} teamModel
   */
  const updateTeam = (teamModel: EditTeamForm) =>
    dispatch(TeamActions.updateTeam(teamModel));

  /**
   * CallBack function
   * Delete team
   * @param {string} id
   */
  const deleteTeam = (id: string) => dispatch(TeamActions.deleteTeam(id));

  /**
   * Get list of teams from global state
   */
  const teams: TeamTypeResponseApi | null = useSelector(
    ({ team }: State) => team.teams
  );

  /**
   * Get team data from global state
   */
  const team: Team | null = useSelector(({ team }: State) => team.team);

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(({ team }: State) => team.loading);

  /**
   * Export callBack functions and states
   */
  return {
    loadTeams,
    updateTeam,
    loadTeamById,
    deleteTeam,
    addTeam,
    teams,
    team,
    loading,
  };
};
