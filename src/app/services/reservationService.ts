import axios from "axios";

import { normalizeApiData } from "app/utils/apiResponse";
import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";
import {
  ReservationAddUpdateType,
  ReservationType,
} from "app/types/reservation";

/**
 * Define Reservation service
 */
const reservationService = {
  /**
   * get all reservation service
   *
   * @param {FilterSearch} data
   * @returns {Promise<ReservationType[]| null>}
   */
  getReservations: (data: FilterSearch): Promise<ReservationType[] | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/reservations`,
            expand: "user,room",
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Get reservation by id
   *
   * @param {string} id
   * @returns {Promise<ReservationType>}
   */
  loadReservationById: (id: string): Promise<ReservationType> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/reservation/${id}`,
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Submit for reservation service
   *
   * @param {ReservationAddUpdateType} data
   * @returns {Promise<string>}
   */
  addReservation: (data: ReservationAddUpdateType): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post(`/reservation`, data)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          const normalizedError = normalizeApiData(error);
          reject(normalizedError);
        });
    });
  },
  /**
   * Put reservation
   *
   * @param {ReservationAddUpdateType} data
   * @returns {Promise<ReservationAddUpdateType | string>}
   */
  putReservation: (
    data: ReservationAddUpdateType
  ): Promise<ReservationType | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/reservation/${data?.id}`, data)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Delete reservation service
   *
   * @param {string} id
   */
  deleteReservation: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/reservation/${id}`,
          })
        )
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

/**
 * Export reservation service
 */
export default reservationService;
