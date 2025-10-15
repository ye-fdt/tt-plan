import * as reduxModule from "redux";
import { applyMiddleware, compose, createStore } from "redux";
import thunk from "redux-thunk";
import { combineReducers } from "redux";

import user from "app/state/user/user.reducer";
import auth from "app/state/auth/auth.reducer";
import team from "app/state/team/team.reducer";
import room from "app/state/room/room.reducer";
import request from "app/state/request/request.reducer";
import plan from "app/state/plan/plan.reducer";
import reservation from "app/state/reservation/reservation.reducer";
import reservationKeyReducer from "app/state/keyReservation/keyReservation.reducer";
import maxDesk from "app/state/maxDeskAvailable/maxDesk.reducer";
import fuse from "../../@fuse/utils/store/fuse";
import { State } from "app/types/store";

/*
Fix for Firefox redux dev tools extension
https://github.com/zalmoxisus/redux-devtools-instrument/pull/19#issuecomment-400637274
*/

// @ts-expect-error
reduxModule.__DO_NOT_USE__ActionTypes.REPLACE = "@@redux/INIT";

const composeEnhancers =
  process.env.NODE_ENV !== "production" &&
  typeof window === "object" &&
  // @ts-expect-error
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? // @ts-expect-error
      window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
        // Specify extension’s options like name, actionsBlacklist, actionsCreators, serialize...
      })
    : compose;

const enhancer = composeEnhancers(applyMiddleware(thunk));

const createReducer = (asyncReducers: reduxModule.ReducersMapObject) =>
  combineReducers({
    auth,
    user,
    team,
    room,
    request,
    plan,
    maxDesk,
    reservation,
    reservationKey: reservationKeyReducer,
    fuse,
    ...asyncReducers,
  });

// @ts-expect-error
export const store = createStore(createReducer(), enhancer);

// @ts-expect-error
store.asyncReducers = {};

export const injectReducer = (key: string, reducer: State) => {
  // @ts-expect-error
  if (store.asyncReducers[key]) {
    return;
  }
  // @ts-expect-error
  store.asyncReducers[key] = reducer;
  // @ts-expect-error
  store.replaceReducer(createReducer(store.asyncReducers));
  return store;
};

export default store;
