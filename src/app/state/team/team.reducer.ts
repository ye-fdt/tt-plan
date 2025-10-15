import { Action } from "app/types/store";
import * as TeamActions from "./team.actions";
import { Team, TeamTypeResponseApi } from "app/types/team";

/**
 * Team state types
 */
export type TeamState = {
  teams?: TeamTypeResponseApi | null;
  team?: Team | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: TeamState = {
  teams: null,
  team: null,
  loading: false,
  error: "",
};

export default function team(
  state: TeamState = initialState,
  action: Action
): TeamState {
  switch (action.type) {
    case TeamActions.LOAD_TEAMS_START:
      return {
        ...state,
        loading: true,
      };

    case TeamActions.LOAD_TEAMS_SUCCESS: {
      return {
        ...state,
        teams: action.payload,
        loading: false,
      };
    }
    case TeamActions.LOAD_TEAMS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case TeamActions.LOAD_TEAM_BY_ID_START:
      return {
        ...state,
        loading: true,
      };

    case TeamActions.LOAD_TEAM_BY_ID_SUCCESS: {
      return {
        ...state,
        team: action.payload,
        loading: false,
      };
    }
    case TeamActions.LOAD_TEAM_BY_ID_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case TeamActions.ADD_TEAM_START: {
      return {
        ...state,
        loading: true,
        team: action.payload,
      };
    }
    case TeamActions.ADD_TEAM_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case TeamActions.ADD_TEAM_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case TeamActions.UPDATE_TEAM_START:
      return {
        ...state,
        loading: true,
      };
    case TeamActions.UPDATE_TEAM_SUCCESS: {
      return {
        ...state,
        team: action.payload,
        loading: false,
      };
    }
    case TeamActions.UPDATE_TEAM_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case TeamActions.DELETE_TEAM_START:
      return {
        ...state,
        loading: true,
      };
    case TeamActions.DELETE_TEAM_SUCCESS: {
      let newTeamsList = {
        data:
          state?.teams?.data?.filter((team) => team.id !== action.payload) ||
          [],
        meta: state?.teams?.meta || { count: 0, page: 1, total: 0 },
      };
      return {
        ...state,
        teams: newTeamsList,
        loading: false,
      };
    }
    case TeamActions.DELETE_TEAM_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    default: {
      return state;
    }
  }
}
