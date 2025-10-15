import { Plan } from "app/types/plan";
import { Action } from "app/types/store";
import * as PlanActions from "./plan.actions";

/**
 * Plan state types
 */
export type PlanState = {
  plans?: Plan[] | null;
  loading?: boolean;
  error?: string;
};

/**
 * Define intial state
 */
const initialState: PlanState = {
  plans: null,
  loading: false,
  error: "",
};

export default function room(
  state: PlanState = initialState,
  action: Action
): PlanState {
  switch (action.type) {
    case PlanActions.LOAD_PLANS_START:
      return {
        ...state,
        loading: true,
      };

    case PlanActions.LOAD_PLANS_SUCCESS: {
      return {
        ...state,
        plans: action.payload,
        loading: false,
      };
    }
    case PlanActions.LOAD_PLANS_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    case PlanActions.LOAD_LAUNCHED_PLAN_START:
      return {
        ...state,
        loading: true,
      };

    case PlanActions.LOAD_LAUNCHED_PLAN_SUCCESS: {
      return {
        ...state,
        loading: false,
      };
    }
    case PlanActions.LOAD_LAUNCHED_PLAN_FAILURE: {
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    }
    default: {
      return state;
    }
  }
}
