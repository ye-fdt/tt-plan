import { User } from "app/types/user";
import { Action } from "app/types/store";
import * as AuthActions from ".";

/**
 * User state types
 */
export type AuthState = {
  success?: boolean;
  error?: {
    email: string | null;
    password: string | null;
  };
  loading?: boolean;
  user?: User | {};
};

/**
 * Define intial state
 */
const initialState: AuthState = {
  success: false,
  error: {
    email: null,
    password: null,
  },
  loading: false,
  user: {},
};

/**
 * Define auth reducer
 *
 * @param {AuthState} state
 * @param {Action} action
 * @returns {AuthState}
 */

export default function auth(
  state: AuthState = initialState,
  action: Action
): AuthState {
  switch (action.type) {
    case AuthActions.LOGIN_START: {
      return {
        ...state,
        loading: true,
      };
    }
    case AuthActions.LOGIN_SUCCESS: {
      return {
        ...state,
        success: true,
        loading: false,
      };
    }
    case AuthActions.LOGIN_FAILURE: {
      return {
        ...state,
        loading: false,
        success: false,
        error: action.payload,
      };
    }
    case AuthActions.REGISTER_START: {
      return {
        ...state,
        loading: true,
        user: action.payload,
      };
    }
    case AuthActions.REGISTER_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case AuthActions.REGISTER_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case AuthActions.ACTIVATE_ACCOUNT_SUCCESS: {
      return {
        ...state,
        user: action.payload,
      };
    }
    case AuthActions.ACTIVATE_ACCOUNT_FAILURE: {
      return {
        ...state,
        error: action.payload,
      };
    }
    case AuthActions.FORGOT_PASSWORD_START: {
      return {
        ...state,
        loading: true,
      };
    }
    case AuthActions.FORGOT_PASSWORD_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case AuthActions.FORGOT_PASSWORD_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case AuthActions.RESET_PASSWORD_START: {
      return {
        ...state,
        loading: true,
      };
    }
    case AuthActions.RESET_PASSWORD_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case AuthActions.RESET_PASSWORD_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    default: {
      return state;
    }
  }
}
