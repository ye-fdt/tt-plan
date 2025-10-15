import React from "react";
import { useTranslation } from "react-i18next";
import { Button, Typography } from "@mui/material";
import SearchBar from "app/common/components/shared-components/SearchBar";
import { Stack } from "@mui/system";

type Props = {
  searchTerm: string;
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
  const { handleReset, onSearchChange, searchTerm } = props;

  return (
    <div className="md:px-20 px-16 mt-20 pb-16">
      <Stack direction="row" alignItems={"center"} flexWrap={"wrap"} gap={1}>
        <SearchBar
          name={"name"}
          searchTerm={searchTerm}
          placeholder={t("teamList.filter.placeholderSearch")}
          onSearchChange={onSearchChange}
        />
        <Button
          className="rounded-2xl"
          variant="contained"
          style={{ marginLeft: 5 }}
          onClick={handleReset}
        >
          <Typography>Clear</Typography>
        </Button>
      </Stack>
    </div>
  );
};

/**
 * Export default filter component
 */
export default FilterComponent;
