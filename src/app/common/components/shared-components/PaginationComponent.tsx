import React from "react";

import { Pagination as MuiPagination } from "@mui/material";
import { styled, spacing } from "@mui/system";

/**
 * Styled component
 */
const PaginationSpacing = styled(MuiPagination)(spacing);

const Pagination = styled(PaginationSpacing)({
  "& .MuiPaginationItem-root": {
    minWidth: 20,
    height: 20,
  },
});

type Props = {
  pagination: {
    page: number;
    limit: number;
  };
  count: number;
  style?: object | {};
  handlePaginate: (pageNumber: number) => void;
};
const PaginationComponent = (props: Props) => {
  /**
   * Init props
   */
  const { pagination, count, style, handlePaginate } = props;

  /**
   * handle page change
   */
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    handlePaginate(value);
  };

  return (
    <Pagination
      count={count}
      page={pagination.page}
      onChange={handleChange}
      color="primary"
      style={style}
    />
  );
};

export default PaginationComponent;
