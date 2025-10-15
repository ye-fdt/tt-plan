import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as ReservationActions from "app/state/reservation";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  ReservationAddUpdateType,
  ReservationType,
} from "app/types/reservation";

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
export const useReservation = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load reservations
   * @param {FilterSearch} data
   */
  const loadReservations = (data: FilterSearch) =>
    dispatch(ReservationActions.loadReservations(data));

  /**
   * CallBack function
   * Load reservation by id
   * @param {string} id
   */
  const loadReservationById = (id: string) =>
    dispatch(ReservationActions.loadReservationById(id));

  /**
   * CallBack function
   * Add reservation
   * @param {ReservationAddUpdateType} data
   */
  const addReservation = (data: ReservationAddUpdateType) =>
    dispatch(ReservationActions.addReservation(data));

  /**
   * CallBack function
   * Update reservation
   * @param {ReservationAddUpdateType} data
   */
  const updateReservation = (data: ReservationAddUpdateType) =>
    dispatch(ReservationActions.updateReservation(data));

  /**
   * CallBack function
   * Delete reservation
   * @param {string} id
   */
  const deleteReservation = (id: string) =>
    dispatch(ReservationActions.deleteReservation(id));

  /**
   * Get list of reservations from global state
   */
  const reservations: ReservationType[] | null = useSelector(
    ({ reservation }: State) => reservation.reservations
  );

  /**
   * Get reservation data from global state
   */
  const reservationById: ReservationType | null = useSelector(
    ({ reservation }: State) => reservation.reservation
  );

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(
    ({ reservation }: State) => reservation.loading
  );

  /**
   * Export callBack functions and states
   */
  return {
    loadReservations,
    loadReservationById,
    addReservation,
    updateReservation,
    deleteReservation,
    reservations,
    reservationById,
    loading,
  };
};
