import React from "react";
import { useTranslation } from "react-i18next";
import { Button, Typography, Chip, Stack } from "@mui/material";

type Props = {
  filters: { [key: string]: any };
  updateFilter: (columnId: string, filterValue: string | any[]) => void;
};
const FilterComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { filters, updateFilter } = props;

  return (
    <div className="w-full mt-8 ">
      <div className="flex flex-row flex-wrap md:px-20 px-16 mt-20 pb-16 w-full ">
        <Stack
          direction="row"
          flexWrap={"wrap"}
          gap={1}
          width={"100%"}
          className=" justify-center"
        >
          <Chip
            label={t("plan.chipOffice")}
            variant={filters.type === "office" ? "filled" : "outlined"}
            onClick={() => updateFilter("type", "office")}
            className="w-1/3"
            color="primary"
          />
          <Chip
            label={t("plan.chipHome")}
            variant={filters.type === "home" ? "filled" : "outlined"}
            onClick={() => updateFilter("type", "home")}
            className="w-1/3"
            color="primary"

          />
        </Stack>
      </div>
    </div>
  );
};

/**
 * Export default filter component
 */
export default FilterComponent;
