import React from "react";
import { useTranslation } from "react-i18next";
import { Button, Typography } from "@mui/material";

import { Stack } from "@mui/system";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  teamConstant,
  teamConstantWithTranslation,
} from "app/constant/teamConstant";
import SelectComponent from "app/common/components/shared-components/Select";
import SearchBar from "app/common/components/shared-components/SearchBar";

type Props = {
  filters: { [key: string]: any };
  searchTerm: string;
  updateFilter: (columnId: string, filterValue: string | any[]) => void;
  onSearchChange: (searchValue: string) => void;
  handleReset: () => void;
};
const FilterComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { filters, searchTerm, updateFilter, onSearchChange, handleReset } =
    props;

  return (
    <div className="md:px-20 px-16 mt-20 pb-16">
      <Stack direction="row" alignItems={"center"} flexWrap={"wrap"} gap={1}>
        <SearchBar
          name={"name"}
          searchTerm={searchTerm}
          placeholder={t("teamList.filter.placeholderSearch")}
          onSearchChange={onSearchChange}
        />
        <SelectComponent
          name={"type"}
          displayEmpty={true}
          data={teamConstantWithTranslation().teamTypeOption}
          value={filters.type}
          placeholder={t("teamList.filter.placeholderTeam")}
          onChange={(e: any) => {
            const { value } = e.target.value;
            updateFilter("type", value);
          }}
          IconComponent={KeyboardArrowDownIcon}
        />
        <Button
          className="rounded-2xl"
          variant="contained"
          style={{ marginLeft: 5 }}
          onClick={handleReset}
        >
          <Typography>{t("teamList.filter.clearBtn")}</Typography>
        </Button>
      </Stack>
    </div>
  );
};

/**
 * Export default filter component
 */
export default FilterComponent;
