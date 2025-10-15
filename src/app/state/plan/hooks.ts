import { useDispatch, useSelector } from "react-redux";

import * as PlanActions from "app/state/plan";
import { State } from "app/types/store";
import { FilterSearch } from "app/types/api";
import { Plan } from "app/types/plan";

/**
 * Custom hook
 * Connect to application store
 */
export const usePlans = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Load plans
   * @param {FilterSearch} data
   */
  const loadPlans = (data: FilterSearch) =>
    dispatch(PlanActions.loadPlans(data));

  /**
   * CallBack function
   * Launched algorithme for plan
   */
  const launchedPlan = () => dispatch(PlanActions.launchedPlans());

  /**
   * Get list of plans from global state
   */
  const plans: Plan[] | null = useSelector(({ plan }: State) => plan.plans);

  /**
   *Get loading from global state
   */
  const loading: boolean = useSelector(({ plan }: State) => plan.loading);

  /**
   * Export callBack functions and states
   */
  return {
    loadPlans,
    launchedPlan,
    plans,
    loading,
  };
};
