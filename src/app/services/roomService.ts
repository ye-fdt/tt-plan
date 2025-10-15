import axios from "axios";

import { normalizeApiData } from "app/utils/apiResponse";
import {
  AddRoomForm,
  EditRoomForm,
  Room,
  RoomTypeResponseApi,
} from "app/types/room";
import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";

/**
 * Define Room service
 */
const roomService = {
  /**
   * get all Room service
   *
   * @param {FilterSearch} data
   * @returns {Promise<RoomTypeResponseApi| null>}
   */
  getRooms: (data: FilterSearch): Promise<RoomTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/rooms`,
            limit: data.limit || 0,
            page: data.page || 0,
            searchQuery: [
              {
                field: "name",
                value: data.filters.name || "",
              },
            ],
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
   * Get room by id
   *
   * @param {string} id
   * @returns {Promise<Room>}
   */
  loadRoomById: (id: string): Promise<Room> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/room/${id}`,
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
   * Submit for room service
   *
   * @param {AddRoomForm} roomModel
   * @returns {Promise<string>}
   */
  addRoom: (roomModel: AddRoomForm): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post(`/room`, roomModel)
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
   * Put room
   *
   * @param {EditRoomForm} roomModel
   * @returns {Promise<EditRoomForm | string>}
   */
  putRoom: (roomModel: EditRoomForm): Promise<Room | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/room/${roomModel.id}`, roomModel)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Delete room service
   *
   * @param {string} id
   */
  deleteRoom: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/room/${id}`,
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
 * Export room service
 */
export default roomService;
