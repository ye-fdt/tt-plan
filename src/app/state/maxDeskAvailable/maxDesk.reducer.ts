import { Action } from "app/types/store";
import * as MaxDeskActions from "./maxDesk.actions";
import { MaxDesk } from "app/types/maxDesk";

/**
 * Max Type state types
 */
export type MaxDeskState = {
  maxDesk?: MaxDesk | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: MaxDeskState = {
  maxDesk: null,
  loading: false,
  error: "",
};
export default function maxDesk(
  state: MaxDeskState = initialState,
  action: Action
): MaxDeskState {
  switch (action.type) {
    case MaxDeskActions.LOAD_MAX_DESK_START:
      return {
        ...state,
        loading: true,
      };

    case MaxDeskActions.LOAD_MAX_DESK_SUCCESS: {
      return {
        ...state,
        maxDesk: action.payload,
        loading: false,
      };
    }
    case MaxDeskActions.LOAD_MAX_DESK_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case MaxDeskActions.UPDATE_MAX_DESK_START:
      return {
        ...state,
        loading: true,
      };
    case MaxDeskActions.UPDATE_MAX_DESK_SUCCESS: {
      return {
        ...state,
        maxDesk: action.payload,
        loading: false,
      };
    }
    case MaxDeskActions.UPDATE_MAX_DESK_FAILURE: {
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
