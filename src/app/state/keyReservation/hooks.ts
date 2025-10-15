import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as ReservationKeyActions from "app/state/keyReservation";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  AddEditKeyReservationForm,
  KeyReservationType,
  KeyReservationTypeResponseApi,
} from "app/types/keyReservation";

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
export const useReservationKey = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load key reservations
   * @param {FilterSearch} data
   */
  const loadKeyReservations = (data: FilterSearch) =>
    dispatch(ReservationKeyActions.loadKeyReservations(data));

  /**
   * CallBack function
   * Load last 7 key reservations
   * @param {FilterSearch} data
   */
  const loadKeyReservationsForSomeLastDays = () =>
    dispatch(ReservationKeyActions.loadKeyReservationsForSomeLastDays());

  /**
   * CallBack function
   * Load reservation key by id
   * @param {string} id
   */
  const loadKeyReservationById = (id: string) =>
    dispatch(ReservationKeyActions.loadKeyReservationById(id));

  /**
   * CallBack function
   * Add key reservation
   * @param {AddEditKeyReservationForm} data
   */
  const addKeyReservation = (data: AddEditKeyReservationForm) =>
    dispatch(ReservationKeyActions.addKeyReservation(data));

  /**
   * CallBack function
   * Update key reservation
   * @param {ReservationAddUpdateType} data
   */
  const updateKeyReservation = (data: AddEditKeyReservationForm) =>
    dispatch(ReservationKeyActions.updateKeyReservation(data));

  /**
   * CallBack function
   * Delete key reservation
   * @param {string} id
   */
  const deleteKeyReservation = (id: string) =>
    dispatch(ReservationKeyActions.deleteKeyReservation(id));

  /**
   * Get list of key reservations from global state
   */
  const reservationssKey: KeyReservationTypeResponseApi | null = useSelector(
    ({ reservationKey }: State) => reservationKey.reservationsKey
  );

  /**
   * Get list of last 7 key reservations from global state
   */
  const lastSomeKeyReservation: KeyReservationType[] | null = useSelector(
    ({ reservationKey }: State) => reservationKey.lastSomeKeyReservation
  );

  /**
   * Get key reservation by id  data from global state
   */
  const keyReservationById: KeyReservationType | null = useSelector(
    ({ reservationKey }: State) => reservationKey.reservationKey
  );

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(
    ({ reservationKey }: State) => reservationKey.loading
  );

  /**
   * Export callBack functions and states
   */
  return {
    loadKeyReservations,
    loadKeyReservationsForSomeLastDays,
    loadKeyReservationById,
    addKeyReservation,
    updateKeyReservation,
    deleteKeyReservation,
    reservationssKey,
    lastSomeKeyReservation,
    keyReservationById,
    loading,
  };
};
