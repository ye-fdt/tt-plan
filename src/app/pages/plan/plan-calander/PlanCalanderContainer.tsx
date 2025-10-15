import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple, useForm } from "@fuse";
import { format } from "date-fns";
import { Puff } from "react-loader-spinner";
import EditIcon from "@mui/icons-material/Edit";

import { useTableFilterPagination } from "app/hooks/useTableFilterPagination";
import { usePlans } from "app/state/plan";
import { useMaterialCardStyles } from "app/styles";
import { useCurrentUser } from "app/state/user";
import { useMaxDeskNumber, useSubmit } from "app/state/maxDeskAvailable";
import { MaxDesk } from "app/types/maxDesk";

import HeaderComponent from "./components/HeaderComponent";
import FilterComponent from "./components/FilterComponent";
import ContainerComponent from "./components/ContainerCompnents";
import EditMaxDeskDialog from "./components/EditMaxDeskDialog";
import EventModal from "./components/EventModal";
import { useTeams } from "app/state/team";
import { useRequest } from "app/state/request";
import { useGlobalStyles } from "app/styles/globalStyles";
import {
  convertHomeDaysToEventsArray,
  convertOfficeDaysToEventsArray,
} from "app/utils/calanderEvent";
import CommonDialog from "app/common/components/shared-components/CommonDialog";
import { useTitleStyles } from "app/styles/title.style";
import { Button } from "@mui/material";

/**
 * Initial filter value
 */
const initialFilterState = { type: "office" };

/**
 * Plan calander Container
 *
 * @returns {JSX.Element}
 */
const PlanCalanderContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init states
   */
  const [homeEventDay, setHomeEventDay] = useState<any>([]);
  const [officeEventDay, setOfficeEventDay] = useState<any>([]);
  const [isOpenEditDeskNumber, setIsOpenEditDeskNumber] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isModalLaunchScriptOpen, setIsModalLaunchScriptOpen] =
    useState<boolean>(false);
  const [startDateEvent, setStartDateEvent] = useState<any>(null);

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * init hook table filter and pagination
   */
  const { filters, updateFilter } =
    useTableFilterPagination(initialFilterState);

  /**
   * Init callBack functions and states
   */
  const { launchedPlan, loadPlans, plans, loading } = usePlans();

  const { roles, user } = useCurrentUser();

  const {
    loadMaxDesk,
    updateMaxDesk,
    maxDesk,
    loading: isLoadingMaxDesk,
  } = useMaxDeskNumber();

  const { teams, loadTeams } = useTeams();

  const { addRequest, loading: isLoadingAddRequest } = useRequest();

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadPlans({});
  }, [filters]);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadMaxDesk();
  }, []);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadTeams({
      limit: 0,
      page: 1,
      filters: {},
    });
  }, []);

  /**
   *  Hook to prepare event to pass to calander
   */
  useEffect(() => {
    if (plans && plans.length > 0) {
      let HomeEvents = convertHomeDaysToEventsArray(plans, filters.type);
      let officeEvent = convertOfficeDaysToEventsArray(plans, filters.type);
      setHomeEventDay(HomeEvents);
      setOfficeEventDay(officeEvent);
    }
  }, [plans, filters.type]);

  const dateMembersCount = officeEventDay?.reduce((acc, event) => {
    const { date, members } = event;
    // Si la date existe déjà, on ajoute la longueur des membres
    if (acc[date]) {
      acc[date] += members.length;
    } else {
      // Sinon, on initialise avec la longueur des membres
      acc[date] = members.length;
    }
    return acc;
  }, {});

  /**
   * Init manage request dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit();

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
   * Init material card style
   */
  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * is access granted for admin
   */
  const isAccessGranted = roles.includes("ROLE_DIRECTOR");

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    name: "",
  });

  useMemo(() => {
    if (isOpenEditDeskNumber) {
      setForm({
        maxDeskNumber: maxDesk.maxDeskNumber,
        id: maxDesk.id,
      });
    }
  }, [isOpenEditDeskNumber]);

  /**
   * Edit max desk number
   * @param data
   */
  const onSubmit = async (data: MaxDesk) => {
    await updateMaxDesk({
      maxDeskNumber: Number(data.maxDeskNumber),
      id: maxDesk.id,
    });
    setIsOpenEditDeskNumber(false);
  };

  /**
   * Handle close modal
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  /**
   * handle date click event
   */
  const handleDateClick = (arg) => {
    if (arg.dateStr <= format(new Date(), "yyyy-MM-dd")) {
      setStartDateEvent(format(new Date(), "yyyy-MM-dd"));
    } else {
      setStartDateEvent(arg.dateStr);
    }
    // or use arg.date if you need a Date object
    setIsModalOpen(true);
  };

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  return (
    <div style={{overflow : 'auto'}}>
      <FusePageSimple
        classes={{
          header: MaterialCardClasses?.layoutHeader,
          toolbar: "my-16 sm:px-24",
        }}
        data-test="planCalenderContainer"
        content={
          <  >
            {isAccessGranted && (
              <>
                <Button
                  data-test="linkButton"
                  variant="contained"
                  color="primary"
                  onClick={() => setIsOpenEditDeskNumber(true)}
                  style={{ color: "#fff", float: "right", margin: 15 }}
                >
                  <EditIcon style={{ color: "white", marginRight: "12px " }} />
                  {t("plan.editDeskBtn")}
                </Button>
              </>
            )}
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("plan.title")}
            </h1>
            {isLoadingAddRequest ? (
              <div
                className={globalStyle.flexCenter}
                style={{ marginTop: 150 }}
              >
                <Puff width="100" color="#3b4cd7" />
              </div>
            ) : (
              <div>
                <FilterComponent
                  filters={filters}
                  updateFilter={updateFilter}
                />
                <ContainerComponent
                  event={
                    filters.type === "home" ? homeEventDay : officeEventDay
                  }
                  user={user}
                  isLoading={loading}
                  isLoadingMaxDesk={isLoadingMaxDesk}
                  maxDesk={maxDesk}
                  dateMembersCount={dateMembersCount}
                  setIsModalOpen={setIsModalOpen}
                  handleDateClick={handleDateClick}
                />
                <EventModal
                  isOpen={isModalOpen}
                  teams={teams}
                  user={user}
                  addRequest={addRequest}
                  onClose={handleCloseModal}
                  selectedDate={startDateEvent}
                />
              </div>
            )}
          </>
        }
      />
      <EditMaxDeskDialog
        title={t("plan.editDialog.title")}
        form={form}
        canSubmit={canSubmit}
        open={isOpenEditDeskNumber}
        handleChange={handleChange}
        setOpen={setIsOpenEditDeskNumber}
        disableButton={disableButton}
        enableButton={enableButton}
        onSubmit={onSubmit}
      />
      {/* <CommonDialog
        title={t("plan.launchedScriptDialog.title")}
        description={t("plan.launchedScriptDialog.description")}
        open={isModalLaunchScriptOpen}
        setOpen={setIsModalLaunchScriptOpen}
        launchedPlan={launchedPlan}
      /> */}
    </div>
  );
};

/**
 * Export default Plan Calander Container
 */
export default PlanCalanderContainer;
