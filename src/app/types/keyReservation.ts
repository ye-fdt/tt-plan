import { ApiMetaType } from "./api";
import { User } from "./user";

/**
 * Export key reservation type
 */
export type KeyReservationType = {
  id: string;
  reservedDate: string;
  reservedBy: User;
  available: number;
  dateCreated?: string;
  dateUpdated?: string;
};

/**
 * Export Key Reservation add type
 */
export type AddEditKeyReservationForm = {
  id?: string;
  reservedDate?: string;
  available?: number;
  userId?: string;
};

/**
 * Export Key Reservation type response api
 */
export type KeyReservationTypeResponseApi = {
  data: KeyReservationType[];
  meta: ApiMetaType;
};
