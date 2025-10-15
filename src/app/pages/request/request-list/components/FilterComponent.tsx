import React from "react";
import { useTranslation } from "react-i18next";
import { Button, Typography, Chip, Stack } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import {
  requestConstant,
  requestConstantWithTranslation,
} from "app/constant/requestConstant";
import SelectComponent from "app/common/components/shared-components/Select";
import { User } from "app/types/user";
import { teamConstant } from "app/constant/teamConstant";
import { opsManagerMail } from "app/constant/userConstant";

type Props = {
  filters: { [key: string]: any };
  chipContent: string;
  isAccessGranted: boolean;
  isAccessGrantedManager: boolean;
  connectedUser: User | null;
  teams:
    | {
        label: string;
        value: string;
      }[]
    | null;
  users:
    | {
        label: string;
        value: string;
      }[]
    | null;
  updateFilter: (columnId: string, filterValue: string | any[]) => void;
  setChipContent(chipContent: string): void;
  handlePaginate: (pageNumber: number) => void;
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
  const {
    filters,
    chipContent,
    isAccessGranted,
    isAccessGrantedManager,
    users,
    teams,
    connectedUser,
    handlePaginate,
    updateFilter,
    setChipContent,
    handleReset,
  } = props;

  /**
   * Handle click chip
   */
  const handleClick = (value: string) => {
    setChipContent(value);
    handlePaginate(1);
  };

  return (
    <div>
      <div className="md:px-20 px-16 mt-20 pb-16">
        <Stack direction="row" alignItems={"center"} flexWrap={"wrap"} gap={1}>
          {isAccessGranted && chipContent === requestConstant.chipAdmin && (
            <>
              <SelectComponent
                name={"userId"}
                displayEmpty={true}
                data={users}
                value={filters.userId}
                placeholder={t("listRequest.filter.user")}
                onChange={(e: any) => {
                  const { value } = e.target.value;
                  updateFilter("userId", value);
                }}
                IconComponent={KeyboardArrowDownIcon}
              />
              <SelectComponent
                name={"teamId"}
                displayEmpty={true}
                data={teams}
                value={filters.teamId}
                placeholder={t("listRequest.filter.team")}
                onChange={(e: any) => {
                  const { value } = e.target.value;
                  updateFilter("teamId", value);
                }}
                IconComponent={KeyboardArrowDownIcon}
              />
            </>
          )}
          <SelectComponent
            name={"status"}
            displayEmpty={true}
            data={requestConstantWithTranslation().status}
            value={filters.status}
            placeholder={t("listRequest.filter.status")}
            onChange={(e: any) => {
              const { value } = e.target.value;
              updateFilter("status", value);
            }}
            IconComponent={KeyboardArrowDownIcon}
          />
          <SelectComponent
            name={"type"}
            displayEmpty={true}
            data={requestConstantWithTranslation().type}
            value={filters.type}
            placeholder={t("listRequest.filter.type")}
            onChange={(e: any) => {
              const { value } = e.target.value;
              updateFilter("type", value);
            }}
            IconComponent={KeyboardArrowDownIcon}
          />
          <Button
            className="rounded-2xl"
            variant="contained"
            onClick={handleReset}
          >
            <Typography>{t("listRequest.filter.clearBtn")}</Typography>
          </Button>
        </Stack>
      </div>
      <div className="flex flex-row flex-wrap md:px-20 px-16 mt-20 pb-16">
        <Stack direction="row" flexWrap={"wrap"} gap={1}>
          {isAccessGranted && (
            <Chip
              label={t("listRequest.allRequest")}
              variant={
                chipContent === requestConstant.chipAdmin
                  ? "filled"
                  : "outlined"
              }
              onClick={() => handleClick(requestConstant.chipAdmin)}
              style={{ minWidth: 150 }}
            />
          )}
          {isAccessGrantedManager && (
            <Chip
              label={t("listRequest.allRequest")}
              variant={
                chipContent === requestConstant.chipManager
                  ? "filled"
                  : "outlined"
              }
              onClick={() => handleClick(requestConstant.chipManager)}
              style={{ minWidth: 150 }}
            />
          )}
          {(isAccessGrantedManager &&
            connectedUser &&
            connectedUser.team.type === teamConstant.teamClient) ||
            (isAccessGrantedManager &&
              connectedUser &&
              connectedUser.email === opsManagerMail && (
                <Chip
                  label={t("listRequest.yourTeamRequest")}
                  variant={
                    chipContent === requestConstant.chipManager
                      ? "filled"
                      : "outlined"
                  }
                  onClick={() => handleClick(requestConstant.chipManager)}
                  style={{ minWidth: 150 }}
                />
              ))}
          <Chip
            label={t("listRequest.yourRequest")}
            variant={
              chipContent === requestConstant.chipUser ? "filled" : "outlined"
            }
            style={{ minWidth: 150 }}
            onClick={() => handleClick(requestConstant.chipUser)}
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
