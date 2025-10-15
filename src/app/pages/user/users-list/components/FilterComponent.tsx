import React from "react";
import { useTranslation } from "react-i18next";
import { Button, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import SearchBar from "app/common/components/shared-components/SearchBar";
import { userConstant } from "app/constant/userConstant";
import SelectComponent from "app/common/components/shared-components/Select";
import { teamConstantWithTranslation } from "app/constant/teamConstant";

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
          placeholder={t("userList.filter.placeholderSearch")}
          onSearchChange={onSearchChange}
        />
        <SelectComponent
          name={"role"}
          displayEmpty={true}
          data={userConstant().selectOptionRoleType}
          value={filters.role}
          placeholder={t("userList.filter.placeholderRole")}
          onChange={(e: any) => {
            const { value } = e.target.value;
            updateFilter("role", value);
          }}
          IconComponent={KeyboardArrowDownIcon}
        />
        <SelectComponent
          name={"teamType"}
          displayEmpty={true}
          data={teamConstantWithTranslation().teamTypeOption}
          value={filters.teamType}
          placeholder={t("userList.filter.placeholderTeam")}
          onChange={(e: any) => {
            const { value } = e.target.value;
            updateFilter("teamType", value);
          }}
          IconComponent={KeyboardArrowDownIcon}
        />
        <Button
          className="rounded-2xl"
          variant="contained"
          onClick={handleReset}
        >
          <Typography>{t("userList.filter.clearBtn")}</Typography>
        </Button>
      </Stack>
    </div>
  );
};

/**
 * Export default filter component
 */
export default FilterComponent;
