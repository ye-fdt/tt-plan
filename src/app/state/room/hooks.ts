import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as RoomActions from "app/state/room";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  AddRoomForm,
  EditRoomForm,
  Room,
  RoomTypeResponseApi,
} from "app/types/room";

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
export const useRooms = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load room
   * @param {FilterSearch} data
   */
  const loadRooms = (data: FilterSearch) =>
    dispatch(RoomActions.loadRooms(data));

  /**
   * CallBack function
   * Load room by id
   * @param {string} id
   */
  const loadRoomById = (id: string) => dispatch(RoomActions.loadRoomById(id));

  /**
   * CallBack function
   * Add room
   * @param {AddRoomForm} roomModel
   */
  const addRoom = (roomModel: AddRoomForm) =>
    dispatch(RoomActions.addRoom(roomModel));

  /**
   * CallBack function
   * Update room
   * @param {EditRoomForm} roomModel
   */
  const updateRoom = (roomModel: EditRoomForm) =>
    dispatch(RoomActions.updateRoom(roomModel));

  /**
   * CallBack function
   * Delete room
   * @param {string} id
   */
  const deleteRoom = (id: string) => dispatch(RoomActions.deleteRoom(id));

  /**
   * Get list of room from global state
   */
  const rooms: RoomTypeResponseApi | null = useSelector(
    ({ room }: State) => room.rooms
  );

  /**
   * Get room data from global state
   */
  const room: Room | null = useSelector(({ room }: State) => room.room);

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(({ room }: State) => room.loading);

  /**
   * Export callBack functions and states
   */
  return {
    loadRooms,
    loadRoomById,
    addRoom,
    updateRoom,
    deleteRoom,
    rooms,
    room,
    loading,
  };
};
