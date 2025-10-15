import { AuthState } from "app/state/auth";
import { MaxDeskState } from "app/state/maxDeskAvailable";
import { PlanState } from "app/state/plan/plan.reducer";
import { RequestState } from "app/state/request";
import { RoomState } from "app/state/room";
import { TeamState } from "app/state/team";
import { UserState } from "app/state/user";
import { ReservationState } from "app/state/reservation";
import { ReservationKeyState } from "app/state/keyReservation";

/**
 * Export action type
 */
export type Action = {
  type?: string;
  payload?: any;
};

/**
 * Export state type
 */
export type State = {
  auth: AuthState;
  user: UserState;
  team: TeamState;
  request: RequestState;
  room: RoomState;
  plan: PlanState;
  maxDesk: MaxDeskState;
  reservation: ReservationState;
  reservationKey: ReservationKeyState;
};
