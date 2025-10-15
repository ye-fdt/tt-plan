import { Action } from "app/types/store";
import * as RequestActions from "./request.actions";
import { RequestTypeResponseApi, Request } from "app/types/request";

/**
 * Room state types
 */
export type RequestState = {
  requests?: RequestTypeResponseApi | null;
  requestsByConnectedUser: RequestTypeResponseApi | null;
  requestsBySameTeam: RequestTypeResponseApi | null;
  requestByOPSTeam: RequestTypeResponseApi | null;
  request: Request | null;
  pendingRequest: Number | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: RequestState = {
  requests: null,
  requestsByConnectedUser: null,
  requestsBySameTeam: null,
  requestByOPSTeam: null,
  request: null,
  pendingRequest: null,
  loading: false,
  error: "",
};

export default function RequestReducer(
  state: RequestState = initialState,
  action: Action
): RequestState {
  switch (action.type) {
    case RequestActions.LOAD_REQUESTS_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_REQUESTS_SUCCESS: {
      return {
        ...state,
        requests: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_BY_CONNECTED_USER_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_REQUESTS_BY_CONNECTED_USER_SUCCESS: {
      return {
        ...state,
        requestsByConnectedUser: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_BY_CONNECTED_USER_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_BY_TEAM_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_REQUESTS_BY_TEAM_SUCCESS: {
      return {
        ...state,
        requestsBySameTeam: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_BY_TEAM_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }

    case RequestActions.LOAD_REQUESTS_BY_OPS_TEAM_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_REQUESTS_BY_OPS_TEAM_SUCCESS: {
      return {
        ...state,
        requestByOPSTeam: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUESTS_BY_OPS_TEAM_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_NUMBER_PENDING_REQUESTS_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_NUMBER_PENDING_REQUESTS_SUCCESS: {
      return {
        ...state,
        pendingRequest: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_NUMBER_PENDING_REQUESTS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUEST_BY_ID_START:
      return {
        ...state,
        loading: true,
      };

    case RequestActions.LOAD_REQUEST_BY_ID_SUCCESS: {
      return {
        ...state,
        request: action.payload,
        loading: false,
      };
    }
    case RequestActions.LOAD_REQUEST_BY_ID_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.ADD_REQUEST_START: {
      return {
        ...state,
        loading: true,
        request: action.payload,
      };
    }
    case RequestActions.ADD_REQUEST_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case RequestActions.ADD_REQUEST_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case RequestActions.UPDATE_REQUEST_START:
      return {
        ...state,
        loading: true,
      };
    case RequestActions.UPDATE_REQUEST_SUCCESS: {
      return {
        ...state,
        request: action.payload,
        loading: false,
      };
    }
    case RequestActions.UPDATE_REQUEST_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RequestActions.DELETE_REQUEST_START:
      return {
        ...state,
        loading: true,
      };
    case RequestActions.DELETE_REQUEST_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case RequestActions.DELETE_REQUEST_FAILURE: {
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
