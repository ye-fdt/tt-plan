import { Action } from "app/types/store";
import * as RoomActions from "./room.actions";
import { Room, RoomTypeResponseApi } from "app/types/room";

/**
 * Room state types
 */
export type RoomState = {
  rooms?: RoomTypeResponseApi | null;
  room: Room | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: RoomState = {
  rooms: null,
  room: null,
  loading: false,
  error: "",
};

export default function room(
  state: RoomState = initialState,
  action: Action
): RoomState {
  switch (action.type) {
    case RoomActions.LOAD_ROOMS_START:
      return {
        ...state,
        loading: true,
      };

    case RoomActions.LOAD_ROOMS_SUCCESS: {
      return {
        ...state,
        rooms: action.payload,
        loading: false,
      };
    }
    case RoomActions.LOAD_ROOMS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RoomActions.LOAD_ROOM_BY_ID_START:
      return {
        ...state,
        loading: true,
      };

    case RoomActions.LOAD_ROOM_BY_ID_SUCCESS: {
      return {
        ...state,
        room: action.payload,
        loading: false,
      };
    }
    case RoomActions.LOAD_ROOM_BY_ID_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case RoomActions.ADD_ROOM_START: {
      return {
        ...state,
        loading: true,
        room: action.payload,
      };
    }
    case RoomActions.ADD_ROOM_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case RoomActions.ADD_ROOM_FAILURE: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case RoomActions.UPDATE_ROOM_START:
      return {
        ...state,
        loading: true,
      };
    case RoomActions.UPDATE_ROOM_SUCCESS: {
      return {
        ...state,
        room: action.payload,
        loading: false,
      };
    }
    case RoomActions.UPDATE_ROOM_FAILURE: {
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
