import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple } from "@fuse";
import { Puff } from "react-loader-spinner";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import { useRequest } from "app/state/request";
import { useCurrentUser } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import FilterComponent from "./components/FilterComponent";
import { requestConstant } from "app/constant/requestConstant";
import ContentComponent from "./components/ContentComponent";
import DialogDelete from "app/common/components/shared-components/DialogDelete";
import DetailsDialog from "./components/DetailsDialog";
import { EditRequestForm } from "app/types/request";
import { useTableFilterPagination } from "app/hooks/useTableFilterPagination";
import useDebounce from "app/hooks/useDebounce";
import { teamConstant } from "app/constant/teamConstant";
import { useTeams } from "app/state/team";
import { getTeamName } from "app/utils/globalFunction";
import EventModal from "app/pages/plan/plan-calander/components/EventModal";
import { useGlobalStyles } from "app/styles/globalStyles";
import { format } from "date-fns";
import { opsManagerMail } from "app/constant/userConstant";
import { useTitleStyles } from "app/styles/title.style";
import { Button } from "@mui/material";

/**
 * Initial filter value
 */
const initialFilterState = { status: "", userId: "", type: "", teamId: "" };

/**
 * Request List Container
 *
 * @returns {JSX.Element}
 */
const RequestListContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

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
   * Init callBack functions and states
   */
  const {
    loadRequests,
    loadRequestsCreatedByTheSameTeam,
    loadRequestsByConnectedUser,
    loadRequestsCreatedByOPSTeam,
    deleteRequest,
    updateRequest,
    addRequest,
    requests,
    requestsByConnectedUser,
    requestsBySameTeam,
    requestsByOPSTeam,
    loading,
  } = useRequest();

  const { loadTeams, teams } = useTeams();

  const { loadUsers, roles, users, user } = useCurrentUser();

  /**
   * Init pagination state management
   */
  const [isOpenDelete, setIsOpenDelete] = useState([false, null]);
  const [isDetailsModelOpen, setIsDetailsModelOpen] = useState([false, null]);
  const [chipContent, setChipContent] = useState("");
  const [isModalAddOpen, setIsModalAddOpen] = useState<boolean>(false);

  /**
   * Init material card style
   */
  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * is access granted for admin
   */
  const isAccessGranted = roles?.includes("ROLE_DIRECTOR");

  const isAccessGrantedManager = roles?.includes("ROLE_MANAGER");

  /**
   * Handle close details dialog
   */
  const handleCloseDetailsDialog = () => {
    setIsDetailsModelOpen([false, null]);
  };

  /**
   * Hook to get chip content first render
   */
  useEffect(() => {
    if (isAccessGranted) {
      setChipContent(requestConstant.chipAdmin);
    } else if (
      (isAccessGrantedManager &&
        user &&
        user.team &&
        user?.team?.type === teamConstant.teamClient) ||
      (isAccessGrantedManager && user && user.email === opsManagerMail)
    ) {
      setChipContent(requestConstant.chipManager);
    } else {
      setChipContent(requestConstant.chipUser);
    }
  }, [isAccessGranted, user, isAccessGrantedManager]);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    if (isAccessGranted) {
      loadRequests({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
      loadRequestsByConnectedUser({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
    } else if (
      isAccessGrantedManager &&
      user &&
      user.team &&
      user?.team?.type === teamConstant.teamClient
    ) {
      loadRequestsCreatedByTheSameTeam({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
      loadRequestsByConnectedUser({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
    } else if (
      isAccessGrantedManager &&
      user &&
      user?.email === opsManagerMail
    ) {
      loadRequestsCreatedByOPSTeam({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
      loadRequestsByConnectedUser({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
    } else {
      loadRequestsByConnectedUser({
        page: pagination.page,
        limit: pagination.limit,
        filters: filters,
      });
    }
  }, [pagination, filters]);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    if (isAccessGranted) {
      loadUsers({
        page: 1,
        limit: 0,
        filters: {},
        searchTerm: "",
      });
    }
  }, [isAccessGranted]);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    if (isAccessGranted) {
      loadTeams({
        page: 1,
        limit: 0,
        filters: {},
        searchTerm: "",
      });
    }
  }, [isAccessGranted]);

  /**
   * re formule users data
   */
  const userList = useMemo(() => {
    if (!users?.data) {
      return [];
    }

    return users.data.map((user) => ({
      label: `${user.firstname} ${user.lastname}`,
      value: user.id.toString(),
    }));
  }, [users]);

  /**
   * re formule teams data
   */
  const teamsList = useMemo(() => {
    if (!teams?.data) {
      return [];
    }

    return teams.data.map((team) => ({
      label: `${getTeamName(team)}`,
      value: team.id.toString(),
    }));
  }, [teams, localStorage.getItem("lang")]);

  /**
   * Handle close modal
   */
  const handleCloseModal = () => {
    setIsModalAddOpen(false);
  };

  /**
   * Edit request
   * @param teamModel
   */
  const onSubmit = async (requestModel: EditRequestForm) => {
    await updateRequest({
      ...requestModel,
    });
  };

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
        data-test="requestListContainer"
        content={
          <>
             <Button
              data-test="linkButton"
              variant="contained"
              color="primary"
              onClick={() => setIsModalAddOpen(true)}
              style={{ color: "#fff", float: "right" , margin : 15}}
            >
              <AddCircleOutlineIcon
                style={{ color: "white", marginRight: "12px " }}
              />
              {t("listRequest.addRequest")}
            </Button>
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("listRequest.title")}
            </h1>

         

            {loading ? (
              <div
                className={globalStyle.flexCenter}
                style={{ marginTop: 150 }}
              >
                <Puff width="100" color="#3b4cd7" />
              </div>
            ) : (
              <>
                <FilterComponent
                  filters={filters}
                  chipContent={chipContent}
                  isAccessGranted={isAccessGranted}
                  isAccessGrantedManager={isAccessGrantedManager}
                  users={userList}
                  connectedUser={user}
                  teams={teamsList}
                  updateFilter={updateFilter}
                  handleReset={handleReset}
                  setChipContent={setChipContent}
                  handlePaginate={handlePaginate}
                />
                <ContentComponent
                  isLoading={loading}
                  requests={requests}
                  requestsByConnectedUser={requestsByConnectedUser}
                  requestsBySameTeam={requestsBySameTeam}
                  requestsByOPSTeam={requestsByOPSTeam}
                  user={user}
                  pagination={pagination}
                  chipContent={chipContent}
                  isAccessGranted={isAccessGranted}
                  isAccessGrantedManager={isAccessGrantedManager}
                  onSubmit={onSubmit}
                  setIsOpenDelete={setIsOpenDelete}
                  setIsDetailsModelOpen={setIsDetailsModelOpen}
                  handlePaginate={handlePaginate}
                />
                <EventModal
                  isOpen={isModalAddOpen}
                  teams={teams}
                  user={user}
                  addRequest={addRequest}
                  onClose={handleCloseModal}
                  selectedDate={format(new Date(), "yyyy-MM-dd")}
                />
              </>
            )}
          </>
        }
      />
      <DialogDelete
        title={t("listRequest.deletePopUp.title")}
        description={t("listRequest.deletePopUp.description") + " ?"}
        data={isOpenDelete[1]}
        open={isOpenDelete}
        setOpen={setIsOpenDelete}
        deleteData={deleteRequest}
      />
      <DetailsDialog
        title={"REQUEST DETAILS"}
        open={isDetailsModelOpen[0]}
        data={isDetailsModelOpen[1]}
        handleClose={handleCloseDetailsDialog}
        setOpen={setIsDetailsModelOpen}
      />
    </div>
  );
};

/**
 * Export default request list container
 */
export default RequestListContainer;
