import { useEffect, useState } from "react";
import { isString } from "lodash";

export function useTableFilterPagination(
  initialFilterState?: Partial<Record<string, any>>,
  limit: number = 10,
  page: number = 1
) {
  /**
   * handle pagination
   */
  const [pagination, setPagination] = useState<{
    limit: number;
    page: number;
  }>({ limit: limit, page: page });

  function updatePagination({ page, limit }) {
    setPagination({
      limit: limit,
      page: page,
    });
  }

  function handlePaginate(pageNumber: number) {
    setPagination({ ...pagination, page: pageNumber });
  }

  /*
   * Handle Filters and searching
   */
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<Record<string, any>>(
    initialFilterState ?? {}
  );
  /**
   * update filters
   * @param columnId
   * @param filterValue
   */
  function updateFilter(columnId: string, filterValue: string | any[]) {
    if (!Array.isArray(filterValue) && !isString(filterValue)) {
      throw new Error("filterValue data type should be string or array of any");
    }

    if (Array.isArray(filterValue) && filterValue.length !== 2) {
      throw new Error("filterValue data must be an array of length 2");
    }

    setFilters((prevFilters) => ({
      ...prevFilters,
      [columnId]: filterValue,
    }));
  }

  /*
   * Handle searching
   */
  function handleSearch(searchValue: string) {
    setSearchTerm(searchValue);
  }

  /*
   * Reset search and filters
   */
  function handleReset() {
    handleSearch("");
    if (initialFilterState) return setFilters(initialFilterState);
  }

  /*
   * Go to first page when data is filtered and searched
   */
  useEffect(() => {
    setPagination({
      limit: limit,
      page: 1,
    });
  }, [filters, searchTerm]);

  return {
    filters,
    pagination,
    searchTerm,
    updateFilter,
    handleReset,
    updatePagination,
    handlePaginate,
    handleSearch,
  };
}
