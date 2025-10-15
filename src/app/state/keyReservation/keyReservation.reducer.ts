import { Action } from "app/types/store";
import * as KeyReservationActions from "./keyReservation.actions";
import {
  KeyReservationType,
  KeyReservationTypeResponseApi,
} from "app/types/keyReservation";

/**
 * Reservation key state types
 */
export type ReservationKeyState = {
  reservationsKey?: KeyReservationTypeResponseApi | null;
  lastSomeKeyReservation?: KeyReservationType[] | null;
  reservationKey?: KeyReservationType | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: ReservationKeyState = {
  reservationsKey: null,
  lastSomeKeyReservation: null,
  reservationKey: null,
  loading: false,
  error: "",
};

export default function reservationKeyReducer(
  state: ReservationKeyState = initialState,
  action: Action
): ReservationKeyState {
  switch (action.type) {
    case KeyReservationActions.LOAD_KEY_RESERVATIONS_START:
      return {
        ...state,
        loading: true,
      };

    case KeyReservationActions.LOAD_KEY_RESERVATIONS_SUCCESS: {
      return {
        ...state,
        reservationsKey: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.LOAD_KEY_RESERVATIONS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.LOAD_KEY_RESERVATIONS_LAST_7_ITEM_START:
      return {
        ...state,
        loading: true,
      };

    case KeyReservationActions.LOAD_KEY_RESERVATIONS_LAST_7_ITEM_SUCCESS: {
      return {
        ...state,
        lastSomeKeyReservation: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.LOAD_KEY_RESERVATIONS_LAST_7_ITEM_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.LOAD_KEY_RESERVATION_BY_ID_START:
      return {
        ...state,
        loading: true,
      };

    case KeyReservationActions.LOAD_KEY_RESERVATION_BY_ID_SUCCESS: {
      return {
        ...state,
        reservationKey: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.LOAD_KEY_RESERVATIONS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.ADD_KEY_RESERVATION_START: {
      return {
        ...state,
        loading: true,
        reservationKey: action.payload,
      };
    }
    case KeyReservationActions.ADD_KEY_RESERVATION_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case KeyReservationActions.ADD_KEY_RESERVATION_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case KeyReservationActions.UPDATE_KEY_RESERVATION_START:
      return {
        ...state,
        loading: true,
      };
    case KeyReservationActions.UPDATE_KEY_RESERVATION_SUCCESS: {
      return {
        ...state,
        reservationsKey: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.UPDATE_KEY_RESERVATION_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case KeyReservationActions.DELETE_KEY_RESERVATION_START:
      return {
        ...state,
        loading: true,
      };
    case KeyReservationActions.DELETE_KEY_RESERVATION_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case KeyReservationActions.DELETE_KEY_RESERVATION_FAILURE: {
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
