import { Action } from "app/types/store";
import * as ReservationActions from "./reservation.actions";
import { ReservationType } from "app/types/reservation";

/**
 * Reservation state types
 */
export type ReservationState = {
  reservations?: ReservationType[] | null;
  reservation: ReservationType | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: ReservationState = {
  reservations: null,
  reservation: null,
  loading: false,
  error: "",
};

export default function reservation(
  state: ReservationState = initialState,
  action: Action
): ReservationState {
  switch (action.type) {
    case ReservationActions.LOAD_RESERVATIONS_START:
      return {
        ...state,
        loading: true,
      };

    case ReservationActions.LOAD_RESERVATIONS_SUCCESS: {
      return {
        ...state,
        reservations: action.payload,
        loading: false,
      };
    }
    case ReservationActions.LOAD_RESERVATIONS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case ReservationActions.LOAD_RESERVATIONS_START:
      return {
        ...state,
        loading: true,
      };

    case ReservationActions.LOAD_RESERVATIONS_SUCCESS: {
      return {
        ...state,
        reservation: action.payload,
        loading: false,
      };
    }
    case ReservationActions.LOAD_RESERVATIONS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case ReservationActions.ADD_RESERVATION_START: {
      return {
        ...state,
        loading: true,
        reservation: action.payload,
      };
    }
    case ReservationActions.ADD_RESERVATION_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case ReservationActions.ADD_RESERVATION_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case ReservationActions.UPDATE_RESERVATION_START:
      return {
        ...state,
        loading: true,
      };
    case ReservationActions.UPDATE_RESERVATION_SUCCESS: {
      return {
        ...state,
        reservation: action.payload,
        loading: false,
      };
    }
    case ReservationActions.UPDATE_RESERVATION_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case ReservationActions.DELETE_RESERVATION_START:
      return {
        ...state,
        loading: true,
      };
    case ReservationActions.DELETE_RESERVATION_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case ReservationActions.DELETE_RESERVATION_FAILURE: {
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
