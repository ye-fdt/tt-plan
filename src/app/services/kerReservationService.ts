import axios from "axios";

import { normalizeApiData } from "app/utils/apiResponse";
import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";
import {
  AddEditKeyReservationForm,
  KeyReservationType,
  KeyReservationTypeResponseApi,
} from "app/types/keyReservation";

/**
 * Define key Reservation service
 */
const keyReservationService = {
  /**
   * get all key reservation service
   *
   * @param {FilterSearch} data
   * @returns {Promise<KeyReservationTypeResponseApi[]| null>}
   */
  getKeyReservations: (
    data: FilterSearch
  ): Promise<KeyReservationTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/keyReservations`,
            expand: "user",
            limit: data?.limit || 0,
            page: data?.page || 1,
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
   * get last  days reservation of key service
   *
   * @param {FilterSearch} data
   * @returns {Promise<KeyReservationType[]| null>}
   */
  getKeyReservationsForSomeLastDays: (): Promise<
    KeyReservationType[] | null
  > => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/keyReservations/lastDays`,
            expand: "user",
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
   * Get reservation of key by id
   *
   * @param {string} id
   * @returns {Promise<KeyReservationType>}
   */
  loadKeyReservationById: (id: string): Promise<KeyReservationType> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/keyReservation/${id}`,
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
   * @param {AddEditKeyReservationForm} data
   * @returns {Promise<string>}
   */
  addKeyReservation: (data: AddEditKeyReservationForm): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post(`/keyReservation`, data)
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
   * Put key reservation
   *
   * @param {AddEditKeyReservationForm} data
   * @returns {Promise<KeyReservationType | string>}
   */
  putKeyReservation: (
    data: AddEditKeyReservationForm
  ): Promise<KeyReservationType | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/keyReservation/${data?.id}`, data)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Delete key reservation service
   *
   * @param {string} id
   */
  deleteKeyReservation: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/keyReservation/${id}`,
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
 * Export key reservation service
 */
export default keyReservationService;
