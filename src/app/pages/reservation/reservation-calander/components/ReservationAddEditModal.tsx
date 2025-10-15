import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
  Typography,
  SelectChangeEvent,
  Modal,
  Popper,
} from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
import dayjs, { Dayjs } from "dayjs";

import { User } from "app/types/user";
import { RoomTypeResponseApi } from "app/types/room";
import { ReservationType } from "app/types/reservation";

import "dayjs/locale/fr";

interface EventModalProps {
  isOpen: boolean;
  reservationById: ReservationType | null;
  type: string;
  onClose: () => void;
  selectedStartDate: string;
  selectedEndDate: string;
  user: User | null;
  rooms: RoomTypeResponseApi | null;
  addReservation: any;
  updateReservation: any;
  setIsOpenDelete: any;
}

const ReservationAddEditModal: React.FC<EventModalProps> = ({
  isOpen,
  reservationById,
  type,
  onClose,
  selectedStartDate,
  selectedEndDate,
  rooms,
  addReservation,
  updateReservation,
  setIsOpenDelete,
}) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init states
   */
  const [description, setDescription] = useState<string>("");
  const [startDate, setStartDate] = useState<Dayjs | null>(
    dayjs(selectedStartDate)
  );
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs(selectedEndDate));
  const [roomId, setRoomId] = useState<string>("");

  /**
   * Effect to edit modal to recover data
   */
  useEffect(() => {
    if (reservationById && type === "edit") {
      setDescription(reservationById?.description);
      setStartDate(dayjs(reservationById.startTime));
      setEndDate(dayjs(reservationById.endTime));
      setRoomId(reservationById?.room?.id);
    } else if (type === "add") {
      setDescription("");
      setStartDate(dayjs(selectedStartDate));
      setEndDate(dayjs(selectedEndDate));
      setRoomId("");
    }
  }, [reservationById, type]);

  /**
   * Handle change startDate
   * @param date
   */
  const handleStartDateChange = (date: Dayjs | null) => {
    setStartDate(date);
  };

  /**
   * Handle change endDate
   * @param date
   */
  const handleEndDateChange = (date: Dayjs | null) => {
    if (date.isSame(startDate) || date.isAfter(startDate)) {
      setEndDate(date);
    }
  };

  /**
   * handle change selected room
   * @param event
   */
  const handleChangeSelectedRoom = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setRoomId(value);
  };

  /**
   * Handle submit form
   * @param e
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let reservationToAdd = {
      id: reservationById?.id || "",
      description,
      startTime: startDate.format("YYYY-MM-DD HH:mm:ss"),
      endTime: endDate.format("YYYY-MM-DD HH:mm:ss"),
      roomId: roomId,
    };
    if (type === "add") {
      addReservation(reservationToAdd);
    } else {
      updateReservation(reservationToAdd);
    }
    onClose();
  };

  /**
   * can submit form
   */
  const canSubmitForm = () => {
    if (!startDate || !endDate || !description || !roomId) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      aria-labelledby="event-modal-title"
      aria-describedby="event-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 10,
          p: 4,
        }}
      >
        <Typography
          variant="h6"
          id="event-modal-title"
          style={{ marginBottom: 10 }}
        >
          {type === "add"
            ? t("reservation.modal.addTitle")
            : t("reservation.modal.editTitle")}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label={t("reservation.modal.description")}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <LocalizationProvider
              adapterLocale="fr"
              dateAdapter={AdapterDayjs as any}
            >
              <DateTimePicker
                label={t("reservation.modal.labelStartTime")}
                value={startDate as any}
                onChange={handleStartDateChange}
                ampm={false}
                views={["year", "month", "day", "hours", "minutes"]}
                viewRenderers={{
                  hours: renderTimeViewClock,
                  minutes: renderTimeViewClock,
                  seconds: renderTimeViewClock,
                }}
                slots={{
                  popper: (props) => (
                    <Popper {...props} sx={{ ...props.sx, zIndex: 10000 }} />
                  ),
                }}
                sx={{
                  width: "100%",
                }}
              />
            </LocalizationProvider>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <LocalizationProvider
              adapterLocale="fr"
              dateAdapter={AdapterDayjs as any}
            >
              <DateTimePicker
                label={t("reservation.modal.labelEndTime")}
                value={endDate as any}
                onChange={handleEndDateChange}
                ampm={false}
                minDate={startDate}
                views={["year", "month", "day", "hours", "minutes"]}
                viewRenderers={{
                  hours: renderTimeViewClock,
                  minutes: renderTimeViewClock,
                  seconds: renderTimeViewClock,
                }}
                slots={{
                  popper: (props) => (
                    <Popper {...props} sx={{ ...props.sx, zIndex: 10000 }} />
                  ),
                }}
                sx={{
                  width: "100%",
                }}
              />
            </LocalizationProvider>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>{t("reservation.modal.room")}</InputLabel>
            <Select
              value={roomId}
              onChange={handleChangeSelectedRoom}
              label={t("reservation.modal.room")}
              fullWidth
              required
            >
              {rooms &&
                rooms?.data?.map((room, key) => {
                  return (
                    <MenuItem key={key} value={room.id}>
                      {room.name}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={1}
            sx={{
              marginTop: 2,
            }}
          >
            <Button
              type="button"
              variant="contained"
              color="primary"
              onClick={onClose}
            >
              {t("reservation.modal.cancel")}
            </Button>
            {reservationById && type === "edit" && (
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  setIsOpenDelete([true, { id: reservationById.id }]),
                    onClose();
                }}
              >
                {t("reservation.modal.delete")}
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              sx={{ mr: 2 }}
              disabled={canSubmitForm()}
            >
              {t("reservation.modal.save")}
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default ReservationAddEditModal;
