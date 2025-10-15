import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple } from "@fuse";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import { useMaterialCardStyles } from "app/styles";
import { Link } from "react-router-dom";
import { useCurrentUser } from "app/state/user";
import ContentComponent from "./components/ContentComponent";
import FilterComponent from "./components/FilterComponent";
import { useTableFilterPagination } from "app/hooks/useTableFilterPagination";
import useDebounce from "app/hooks/useDebounce";
import DialogDelete from "app/common/components/shared-components/DialogDelete";
import { Button } from "@mui/material";
import { useTitleStyles } from "app/styles/title.style";

/**
 * Initial filter value
 */
const initialFilterState = { role: "", teamType: "" };

/**
 * User List Container
 *
 * @returns {JSX.Element}
 */
const UsersListContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init callBack functions and states
   */
  const { loading, users, roles, user, loadUsers, deleteUser } =
    useCurrentUser();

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
   * Init pagination state management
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
    loadUsers({
      page: pagination.page,
      limit: pagination.limit,
      filters: filters,
      searchTerm: searchDebounce?.toLowerCase(),
    });
  }, [pagination, filters, searchDebounce]);

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  /**
   * Return JSX content
   */
  return (
    <div>
      <FusePageSimple
        classes={{
          header: MaterialCardClasses?.layoutHeader,
          toolbar: "my-16 sm:px-24",
        }}
        data-test="usersListContainer"
        content={
          <>
            {isAccessGranted && (
              <Button
                data-test="linkButton"
                variant="contained"
                color="primary"
                component={Link}
                to="/userAdd"
                style={{ color: "#fff", float: "right", margin: 15 }}
              >
                <AddCircleOutlineIcon
                  style={{ color: "white", marginRight: "12px " }}
                />
                {t("userList.addUser")}
              </Button>
            )}
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("userList.title")}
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
              users={users}
              pagination={pagination}
              isAccessGranted={isAccessGranted}
              handlePaginate={handlePaginate}
              setIsOpenDelete={setIsOpenDelete}
            />
          </>
        }
      />
      <DialogDelete
        title={t("userList.dialogDelete.title")}
        description={
          t("userList.dialogDelete.description") +
          " " +
          isOpenDelete[1]?.firstname +
          " " +
          isOpenDelete[1]?.lastname +
          " ?"
        }
        data={isOpenDelete[1]}
        open={isOpenDelete}
        setOpen={setIsOpenDelete}
        deleteData={deleteUser}
      />
    </div>
  );
};

export default UsersListContainer;
