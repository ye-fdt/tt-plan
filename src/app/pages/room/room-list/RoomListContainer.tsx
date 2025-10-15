import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple, useForm } from "@fuse";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { Link } from "react-router-dom";
import { useRooms, useSubmit } from "app/state/room";
import { useMaterialCardStyles } from "app/styles";
import HeaderComponent from "./components/HeaderComponent";
import FilterComponent from "./components/FilterComponent";
import ContentComponent from "./components/ContentComponent";
import DialogDelete from "app/common/components/shared-components/DialogDelete";
import EditRoomDialog from "./components/EditRoomDialog";
import { EditRoomForm } from "app/types/room";
import { useTableFilterPagination } from "app/hooks/useTableFilterPagination";
import { useCurrentUser } from "app/state/user";
import { Button } from "@mui/material";
import { useTitleStyles } from "app/styles/title.style";

/**
 * Initial filter value
 */
const initialFilterState = { name: "" };

/**
 * Room List Container
 *
 * @returns {JSX.Element}
 */
const RoomListContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init callBack functions and states
   */
  const { loadRooms, deleteRoom, rooms, updateRoom, loading } = useRooms();

  const { roles } = useCurrentUser();

  /**
   * Init states
   */
  const [isOpenDelete, setIsOpenDelete] = useState([false, null]);
  const [isOpenEdit, setIsOpenEdit] = useState([false, null]);

  /**
   * Init material card style
   */
  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * Init manage request dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  /**
   * init hook table filter and pagination
   */
  const {
    filters,
    pagination,
    searchTerm,
    handleReset,
    handlePaginate,
    handleSearch,
  } = useTableFilterPagination(initialFilterState);

  /**
   * Disable button if form invalid
   */
  const disableButton = () => {
    setCanSubmit(false);
  };

  /**
   * Enable button if form invalid
   */
  const enableButton = () => {
    setCanSubmit(true);
  };

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadRooms({
      page: pagination.page,
      limit: pagination.limit,
      filters: {
        name: searchTerm,
      },
    });
  }, [pagination, filters]);

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    name: "",
  });

  useMemo(() => {
    if (isOpenEdit[1] !== null) {
      setForm({
        name: isOpenEdit[1]["name"],
        id: isOpenEdit[1]["id"],
      });
    }
  }, [isOpenEdit]);

  /**
   * isAccess granted to add, edit, delete user
   */
  const isAccessGranted = roles.includes("ROLE_DIRECTOR");

  /**
   * Edit Room
   * @param roomModel
   */
  const onSubmit = async (roomModel: EditRoomForm) => {
    await updateRoom({
      ...roomModel,
      id: isOpenEdit[1]["id"],
    });
    setIsOpenEdit([false, null]);
  };

  return (
    <div>
      <FusePageSimple
        classes={{
          header: MaterialCardClasses?.layoutHeader,
          toolbar: "my-16 sm:px-24",
        }}
        data-test="requestListContainer"
        content={
          <>
            {isAccessGranted && (
              <Button
                data-test="linkButton"
                variant="contained"
                color="primary"
                component={Link}
                to="/roomAdd"
                style={{ color: "#fff", float: "right", margin: 15 }}
              >
                <AddCircleOutlineIcon
                  style={{ color: "white", marginRight: "12px " }}
                />
                {t("listRoom.addRoom")}
              </Button>
            )}
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("listRoom.title")}
            </h1>

            <FilterComponent
              searchTerm={searchTerm}
              onSearchChange={handleSearch}
              handleReset={handleReset}
            />
            <ContentComponent
              isLoading={loading}
              rooms={rooms}
              pagination={pagination}
              isAccessGranted={isAccessGranted}
              handlePaginate={handlePaginate}
              setIsOpenDelete={setIsOpenDelete}
              setIsOpenEdit={setIsOpenEdit}
            />
          </>
        }
      />
      <DialogDelete
        title={t("listRoom.deletePopUp.title")}
        description={t("listRoom.deletePopUp.description") + " ?"}
        data={isOpenDelete[1]}
        open={isOpenDelete}
        setOpen={setIsOpenDelete}
        deleteData={deleteRoom}
      />
      <EditRoomDialog
        title={t("listRoom.editDialog.title")}
        form={form}
        canSubmit={canSubmit}
        open={isOpenEdit}
        handleChange={handleChange}
        setOpen={setIsOpenEdit}
        disableButton={disableButton}
        enableButton={enableButton}
        onSubmit={onSubmit}
      />
    </div>
  );
};
/**
 * Export Room list container
 */
export default RoomListContainer;
