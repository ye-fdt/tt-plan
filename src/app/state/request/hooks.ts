import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as RequestActions from "app/state/request";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import {
  AddRequestForm,
  EditRequestForm,
  Request,
  RequestTypeResponseApi,
} from "app/types/request";

/**
 * Custom hook
 * Manage edit and add dialog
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
export const useRequest = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load requests
   * @param {FilterSearch} data
   */
  const loadRequests = (data: FilterSearch) =>
    dispatch(RequestActions.loadRequests(data));

  /**
   * CallBack function
   * Load requests created by user
   * @param {FilterSearch} data
   */
  const loadRequestsByConnectedUser = (data: FilterSearch) =>
    dispatch(RequestActions.loadRequestsCreatedByConnectedUser(data));

  /**
   * CallBack function
   * Load requests by  the same team
   * @param {FilterSearch} data
   */
  const loadRequestsCreatedByTheSameTeam = (data: FilterSearch) =>
    dispatch(RequestActions.loadRequestsCreatedByTheSameTeam(data));

  /**
   * CallBack function
   * Load requests by ops team
   * @param {FilterSearch} data
   */
  const loadRequestsCreatedByOPSTeam = (data: FilterSearch) =>
    dispatch(RequestActions.loadRequestsByOPSTeam(data));

  /**
   * CallBack function
   * Load number pending request by id
   *
   */
  const loadNumberPendingRequest = () =>
    dispatch(RequestActions.loadNumberPendingRequest());

  /**
   * CallBack function
   * Load request by id
   * @param {string} id
   */
  const loadRequestById = (id: string) =>
    dispatch(RequestActions.loadRequestById(id));

  /**
   * CallBack function
   * Add request
   * @param {Request} requestModel
   */
  const addRequest = (requestModel: AddRequestForm) =>
    dispatch(RequestActions.addRequest(requestModel));

  /**
   * CallBack function
   * Update Request
   * @param {Request} requestModel
   */
  const updateRequest = (requestModel: EditRequestForm) =>
    dispatch(RequestActions.updateRequest(requestModel));

  /**
   * CallBack function
   * Delete Request
   * @param {string} id
   */
  const deleteRequest = (id: string) =>
    dispatch(RequestActions.deleteRequest(id));

  /**
   * Get list of requests from global state
   */
  const requests: RequestTypeResponseApi | null = useSelector(
    ({ request }: State) => request.requests
  );

  /**
   * Get list of requests created by connected user from global state
   */
  const requestsByConnectedUser: RequestTypeResponseApi | null = useSelector(
    ({ request }: State) => request.requestsByConnectedUser
  );

  /**
   * Get list of requests created by the same team
   */
  const requestsBySameTeam: RequestTypeResponseApi | null = useSelector(
    ({ request }: State) => request.requestsBySameTeam
  );

  /**
   * Get list of requests created by ops team
   */
  const requestsByOPSTeam: RequestTypeResponseApi | null = useSelector(
    ({ request }: State) => request.requestByOPSTeam
  );

  /**
   * Get request data from global state
   */
  const request: Request | any = useSelector(
    ({ request }: State) => request.request
  );

  /**
   * Get pending request data from global state
   */
  const pendingRequest: Request | any = useSelector(
    ({ request }: State) => request.pendingRequest
  );

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(({ request }: State) => request.loading);

  /**
   * Export callBack functions and states
   */
  return {
    loadRequests,
    loadRequestsByConnectedUser,
    loadRequestsCreatedByTheSameTeam,
    loadRequestsCreatedByOPSTeam,
    loadRequestById,
    loadNumberPendingRequest,
    addRequest,
    updateRequest,
    deleteRequest,
    requestsByOPSTeam,
    requests,
    requestsByConnectedUser,
    requestsBySameTeam,
    pendingRequest,
    request,
    loading,
  };
};
