import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple } from "@fuse";
import { Link } from "react-router-dom";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import { useTeams } from "app/state/team";
import { useMaterialCardStyles } from "app/styles";
import FilterComponent from "./components/FilterComponent";
import ContentComponent from "./components/ContentComponent";
import { useTableFilterPagination } from "app/hooks/useTableFilterPagination";
import useDebounce from "app/hooks/useDebounce";
import DialogDelete from "app/common/components/shared-components/DialogDelete";
import { useCurrentUser } from "app/state/user";
import { Button } from "@mui/material";
import { useTitleStyles } from "app/styles/title.style";

/**
 * Initial filter value
 */
const initialFilterState = { name: "", type: "" };

/**
 * Teams List Container
 *
 * @returns {JSX.Element}
 */
const TeamListContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init callBack functions and states
   */
  const { loadTeams, deleteTeam, teams, loading } = useTeams();

  const { loadUsers } = useCurrentUser();

  const { roles } = useCurrentUser();

  /**
   * init hook table filter and pagination
   */
  const {
    filters,
    pagination,
    searchTerm,
    handleReset,
    handlePaginate,
    updateFilter,
    handleSearch,
  } = useTableFilterPagination(initialFilterState);

  /**
   * use debounce search
   */
  const searchDebounce = useDebounce(searchTerm, 500);

  /**
   * Init material card style
   */
  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * Init states
   */
  const [isOpenDelete, setIsOpenDelete] = useState<any>([false, null]);

  /**
   * isAccess granted to add, edit, delete user
   */
  const isAccessGranted = roles.includes("ROLE_DIRECTOR");

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadTeams({
      page: pagination.page,
      limit: pagination.limit,
      filters: filters,
      searchTerm: searchDebounce?.toLowerCase(),
    });
  }, [pagination, filters, searchDebounce]);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadUsers({
      page: 1,
      limit: 0,
      filters: [],
    });
  }, []);

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  return (
    <div>
      <FusePageSimple
        classes={{
          header: MaterialCardClasses?.layoutHeader,
          toolbar: "my-16 sm:px-24",
        }}
        data-test="teamListContainer"
        content={
          <>
            {isAccessGranted && (
              <Button
                data-test="linkButton"
                variant="contained"
                color="primary"
                component={Link}
                to="/teamAdd"
                style={{ color: "#fff", float: "right", margin: 15 }}
              >
                <AddCircleOutlineIcon
                  style={{ color: "white", marginRight: "12px " }}
                />
                {t("teamList.addTeam")}
              </Button>
            )}
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("teamList.title")}
            </h1>

            <FilterComponent
              filters={filters}
              searchTerm={searchTerm}
              updateFilter={updateFilter}
              onSearchChange={handleSearch}
              handleReset={handleReset}
            />
            <ContentComponent
              isLoading={loading}
              teams={teams}
              pagination={pagination}
              isAccessGranted={isAccessGranted}
              handlePaginate={handlePaginate}
              setIsOpenDelete={setIsOpenDelete}
            />
          </>
        }
      />
      <DialogDelete
        title={t("teamList.deletePopUp.title")}
        description={t("teamList.deletePopUp.description") + " ?"}
        data={isOpenDelete[1]}
        open={isOpenDelete}
        setOpen={setIsOpenDelete}
        deleteData={deleteTeam}
      />
    </div>
  );
};

/**
 * Export default team list container
 */
export default TeamListContainer;
