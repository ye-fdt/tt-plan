import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as MaxDeskActions from "app/state/maxDeskAvailable";
import { State } from "app/types/store";
import { MaxDesk } from "app/types/maxDesk";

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
export const useMaxDeskNumber = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load max desk
   * @param {any} data
   */
  const loadMaxDesk = () => dispatch(MaxDeskActions.loadMaxDesk());

  /**
   * CallBack function
   * Update max desk
   * @param {MaxDesk} data
   */
  const updateMaxDesk = (data: MaxDesk) =>
    dispatch(MaxDeskActions.updateMaxDesk(data));

  /**
   * Get max desk data from global state
   */
  const maxDesk: MaxDesk | null = useSelector(
    ({ maxDesk }: State) => maxDesk.maxDesk
  );

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(({ maxDesk }: State) => maxDesk.loading);

  return {
    loadMaxDesk,
    updateMaxDesk,
    maxDesk,
    loading,
  };
};
