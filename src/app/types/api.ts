/**
 * Export api meta response type
 */
export type ApiMetaType = {
  page: number;
  count: number;
  total: number;
};

/**
 * Export filter type load teams
 */
export type FilterSearch = {
  page?: number | null;
  limit?: number | null;
  filters?: Record<string, any>;
  searchTerm?: string;
};
