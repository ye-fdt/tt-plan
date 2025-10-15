import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FusePageSimple } from "@fuse";
import { format } from "date-fns";
import { useMaterialCardStyles } from "app/styles";
import { useReservation } from "app/state/reservation";
import { useCurrentUser } from "app/state/user";
import {
  convertDateToTimezoneOffset,
  convertReservationEvent,
} from "app/utils/calanderEvent";
import ReservationAddEditModal from "./components/ReservationAddEditModal";
import { useRooms } from "app/state/room";
import DialogDelete from "app/common/components/shared-components/DialogDelete";
import BigCalender from "./components/BigCalender";
import { useTitleStyles } from "app/styles/title.style";

type MyArrayType<T> = [boolean, T, string];
/**
 * Reservation List Container
 *
 * @returns {JSX.Element}
 */
const ReservationCalanderContainer = (): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init states
   */
  const [eventDay, setEventDay] = useState<any>([]);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [isOpenDelete, setIsOpenDelete] = useState<MyArrayType<any>>([
    false,
    null,
    "",
  ]);
  const [isOpenAddEditModal, setIsOpenAddEditModal] = useState<
    MyArrayType<any>
  >([false, null, ""]);

  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * Init callBack functions and states
   */
  const {
    addReservation,
    deleteReservation,
    updateReservation,
    loadReservations,
    reservations,
    loading,
  } = useReservation();

  const { user } = useCurrentUser();

  const { loadRooms, rooms } = useRooms();

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadReservations({});
  }, []);

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadRooms({
      page: 1,
      limit: 10,
      filters: {},
    });
  }, []);

  /**
   *  Hook to prepare event to pass to calander
   */
  useEffect(() => {
    if (reservations && reservations.length > 0) {
      let events = convertReservationEvent(reservations);
      setEventDay(events);
    }
  }, [reservations]);

  /**
   * handle click event
   * @param info
   */
  const handleEventClick = (info: any) => {
    const data = {
      id: info?.id || "",
      description: info?.title,
      startTime: convertDateToTimezoneOffset(info?.start),
      endTime: convertDateToTimezoneOffset(info?.end),
      room: info?.room,
    };

    if (user?.id === info?.user?.id) {
      setIsOpenAddEditModal([true, data, "edit"]);
    }
  };

  /**
   * Handle date click
   * @param info
   */
  const handleDateClick = (info: any) => {
    setSelectedStartDate(format(info.start, "yyyy-MM-dd H:m:s"));
    setSelectedEndDate(format(info.end, "yyyy-MM-dd H:m:s"));
    setIsOpenAddEditModal([true, null, "add"]);
  };

  /**
   * Handle close model
   */
  const handleCloseModal = () => {
    setIsOpenAddEditModal([false, null, ""]);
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
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("reservation.title")}
            </h1>
            <BigCalender
              event={eventDay}
              user={user}
              isLoading={loading}
              handleEventClick={handleEventClick}
              handleDateClick={handleDateClick}
            />
            <ReservationAddEditModal
              isOpen={isOpenAddEditModal[0]}
              user={user}
              rooms={rooms}
              reservationById={isOpenAddEditModal[1]}
              type={isOpenAddEditModal[2]}
              selectedStartDate={selectedStartDate}
              selectedEndDate={selectedEndDate}
              addReservation={addReservation}
              updateReservation={updateReservation}
              onClose={handleCloseModal}
              setIsOpenDelete={setIsOpenDelete}
            />
          </>
        }
      />
      <DialogDelete
        title={t("reservation.modalDelete.title")}
        description={t("reservation.modalDelete.description")}
        data={isOpenDelete[1]}
        open={isOpenDelete}
        setOpen={setIsOpenDelete}
        deleteData={deleteReservation}
      />
    </div>
  );
};

/**
 * Export default reservation calander conatiner
 */
export default ReservationCalanderContainer;
