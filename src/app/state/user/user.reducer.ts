import { User, UsersTypeResponseApi } from "app/types/user";
import { Action } from "app/types/store";
import * as UserActions from ".";

/**
 * User state types
 */
export type UserState = {
  roles?: User["roles"];
  user?: User | null;
  userById?: User | null;
  users?: UsersTypeResponseApi | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: UserState = {
  roles: ["ROLE_EMPLOYEE"],
  user: null,
  userById: null,
  users: null,
  loading: false,
  error: "",
};

/**
 * Define user reducer
 *
 * @param state
 * @param action
 * @returns {UserState}
 */
export default function user(
  state: UserState = initialState,
  action: Action
): UserState {
  switch (action.type) {
    case UserActions.SET_USER_DATA: {
      return {
        ...state,
        ...action.payload,
      };
    }
    case UserActions.LOADING_DONE: {
      return {
        ...state,
        loading: false,
      };
    }
    case UserActions.USER_LOGGED_OUT: {
      return initialState;
    }
    case UserActions.LOAD_USER_START:
      return {
        ...state,
        loading: true,
      };

    case UserActions.LOAD_USER_SUCCESS: {
      return {
        ...state,
        user: action.payload,
        loading: false,
      };
    }
    case UserActions.LOAD_USER_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.LOAD_USER_BY_ID_START:
      return {
        ...state,
        loading: true,
      };

    case UserActions.LOAD_USER_BY_ID_SUCCESS: {
      return {
        ...state,
        userById: action.payload,
        loading: false,
      };
    }
    case UserActions.LOAD_USER_BY_ID_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.USER_REGISTER_START:
      return {
        ...state,
        loading: true,
      };
    case UserActions.USER_REGISTER_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case UserActions.USER_REGISTER_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.UPDATE_PROFILE_START:
      return {
        ...state,
        loading: true,
      };

    case UserActions.UPDATE_PROFILE_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }

    case UserActions.UPDATE_PROFILE_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.UPDATE_PASSWORD_START:
      return {
        ...state,
        loading: true,
      };

    case UserActions.UPDATE_PASSWORD_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }

    case UserActions.UPDATE_PASSWORD_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.LOAD_USERS_START:
      return {
        ...state,
        loading: true,
      };

    case UserActions.LOAD_USERS_SUCCESS: {
      return {
        ...state,
        users: action.payload,
        loading: false,
      };
    }
    case UserActions.LOAD_USERS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case UserActions.DELETE_USER_START:
      return {
        ...state,
        loading: true,
      };
    case UserActions.DELETE_USER_SUCCESS: {
      let newUsersList = {
        data:
          state?.users?.data?.filter((user) => user.id !== action.payload) ||
          [],
        meta: state?.users?.meta || { count: 0, page: 1, total: 0 },
      };
      return {
        ...state,
        users: newUsersList,
        loading: false,
      };
    }
    case UserActions.DELETE_USER_FAILURE: {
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
