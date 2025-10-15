import axios from "axios";
import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";
import {
  AddRequestForm,
  EditRequestForm,
  Request,
  RequestTypeResponseApi,
} from "app/types/request";

/**
 * Define request service
 */
const requestService = {
  /**
   * get all request service
   *
   * @param {FilterSearch} data
   * @returns {Promise<RequestTypeResponseApi| null>}
   */
  getRequests: (data: FilterSearch): Promise<RequestTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/requests`,
            limit: data.limit || 0,
            page: data.page || 0,
            expand: "affectedTo,user,team",
            searchQuery: [
              {
                field: "status",
                value: data.filters.status || "",
              },
              {
                field: "userId",
                value: data.filters.userId || "",
              },
              {
                field: "type",
                value: data.filters.type || "",
              },
              {
                field: "teamId",
                value: data.filters.teamId || "",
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
   * get all request service
   *
   * @param {FilterSearch} data
   * @returns {Promise<RequestTypeResponseApi| null>}
   */
  getRequestsCreatedByConnectedUser: (
    data: FilterSearch
  ): Promise<RequestTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/requests-user`,
            limit: data.limit || 0,
            page: data.page || 0,
            expand: "affectedTo,user,team",
            searchQuery: [
              {
                field: "status",
                value: data.filters.status || "",
              },
              {
                field: "type",
                value: data.filters.type || "",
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
   * get request created by the same team service
   *
   * @param {FilterSearch} data
   * @returns {Promise<RequestTypeResponseApi| null>}
   */
  loadRequestsCreatedByTheSameTeam: (
    data: FilterSearch
  ): Promise<RequestTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/requests-by-team`,
            limit: data.limit || 0,
            page: data.page || 0,
            expand: "affectedTo,user,team",
            searchQuery: [
              {
                field: "status",
                value: data.filters.status || "",
              },
              {
                field: "type",
                value: data.filters.type || "",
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
   * get request created by ops team service
   *
   * @param {FilterSearch} data
   * @returns {Promise<RequestTypeResponseApi| null>}
   */
  loadRequestsCreatedByOPSTeam: (
    data: FilterSearch
  ): Promise<RequestTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/requests-by-team-ops`,
            limit: data.limit || 0,
            page: data.page || 0,
            expand: "affectedTo,user,team",
            searchQuery: [
              {
                field: "status",
                value: data.filters.status || "",
              },
              {
                field: "type",
                value: data.filters.type || "",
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
   * get number f pending request service
   *
   * @param {FilterSearch} data
   * @returns {Promise<number| null>}
   */
  getNumberPendingRequest: (): Promise<number | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/number-pending-requests`,
            expand: "affectedTo,user,team",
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
   * Get request by id
   *
   * @param {string} id
   * @returns {Promise<Request>}
   */
  loadRequestById: (id: string): Promise<Request> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/request/${id}`,
            expand: "affectedTo,user,team",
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
   * Submit for request service
   *
   * @param {AddRequestForm} requestModel
   * @returns {Promise<string>}
   */
  addRequest: (requestModel: AddRequestForm): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/request", requestModel)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Put request
   *
   * @param {Request} requestModel
   * @returns {Promise<Request | string>}
   */
  putRequest: (requestModel: EditRequestForm): Promise<Request | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/request/${requestModel.id}`, requestModel)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Delete request service
   *
   * @param {string} id
   */
  deleteRequest: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/request/${id}`,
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
 * Export request service
 */
export default requestService;
