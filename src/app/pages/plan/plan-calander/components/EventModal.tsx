import React, { useState, useMemo, useEffect } from "react";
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
} from "@mui/material";
import { getWeekDays } from "app/utils/Months";
import { requestConstant } from "app/constant/requestConstant";
import { AddRequestForm } from "app/types/request";
import { getDayNameFromDate } from "app/utils/calanderEvent";
import { TeamTypeResponseApi } from "app/types/team";
import { User } from "app/types/user";
import { teamConstant } from "app/constant/teamConstant";
import i18n from "i18n";
import { convertDate } from "app/utils/globalFunction";

// Function to check if a date is a weekend (Saturday or Sunday)
const isWeekend = (date: Date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

const weekDaysTranslated = (day: string) => {
  switch (day) {
    case "Monday":
      return i18n.t("listRequest.weekDays.monday");
    case "Tuesday":
      return i18n.t("listRequest.weekDays.tuesday");
    case "Wednesday":
      return i18n.t("listRequest.weekDays.wednesday");
    case "Thursday":
      return i18n.t("listRequest.weekDays.thursday");
    case "Friday":
      return i18n.t("listRequest.weekDays.friday");
    default:
      return "";
  }
};

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: string;
  user: User | null;
  teams: TeamTypeResponseApi | null;
  addRequest: (requestModel: AddRequestForm) => any;
}

const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
  teams,
  user,
  addRequest,
}) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init states
   */
  const [description, setDescription] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [repeats, setRepeats] = useState<string>(requestConstant.REPEAT_ONCE);
  const [typeRequest, setTypeRequest] = useState<string>("");
  const [teamId, setTeamId] = useState<string>("");
  const [fixedHomeDays, setFixedHomeDays] = useState<string[] | null>([]);
  const [previousHomeDays, setPreviousHomeDays] = useState<string[] | null>([]);
  const [error, setError] = useState("");

  /**
   * Inti constant
   */
  const filtredTeams =
    (teams &&
      teams?.data?.filter(
        (team) =>
          team.type === teamConstant.teamClient && team.id !== user?.team?.id
      )) ||
    [];

  // Verify the role of user and his teams is team client or not
  const isAccessGrantedSwitchingTeams =
    user &&
    (user?.roles[0] === "ROLE_MANAGER" || user?.roles[0] === "ROLE_DIRECTOR") &&
    user?.team?.type === teamConstant.teamClient;

  const showEndDateAndSelectWeekDays = repeats !== requestConstant.REPEAT_ONCE;

  const showSelectDays = typeRequest !== requestConstant.SWITCHING_TEAMS;

  const selectWeeklyDirectly =
    typeRequest === requestConstant.SWITCHING_TEAMS ||
    typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS;

  // Get the current date
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  useEffect(() => {
    if (selectedDate) {
      setStartDate(selectedDate);
      setEndDate(selectedDate);
    }
  }, [selectedDate]);

  /**
   * Check if type if switching teams then disable repeat select
   */
  useEffect(() => {
    if (selectWeeklyDirectly) {
      setRepeats(requestConstant.REPEAT_WEEKLY);
    }
  }, [typeRequest, selectWeeklyDirectly]);

  /**
   * Reinitialize fixed home days if the type of request is switching teams
   */
  useMemo(() => {
    if (
      typeRequest === requestConstant.SWITCHING_TEAMS ||
      repeats === requestConstant.REPEAT_ONCE
    ) {
      setFixedHomeDays([]);
    }
  }, [typeRequest]);

  /**
   * Handle submit form
   * @param e
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeRequest !== requestConstant.SWITCHING_TEAMS) {
      const data: AddRequestForm = {
        description: description,
        type: typeRequest,
        startDate: startDate?.slice(0, 10),
        endDate:
          repeats === requestConstant.REPEAT_WEEKLY
            ? endDate?.slice(0, 10)
            : startDate?.slice(0, 10),
        fixedHomeDays:
          repeats === requestConstant.REPEAT_WEEKLY
            ? fixedHomeDays
            : [getDayNameFromDate(startDate)],
        repeat: repeats,
        previousHomeDays:
          typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS
            ? previousHomeDays
            : null,
      };
      addRequest(data);
    } else if (typeRequest === requestConstant.SWITCHING_TEAMS) {
      const data: AddRequestForm = {
        description: description,
        type: typeRequest,
        startDate: startDate?.slice(0, 10),
        endDate:
          repeats === requestConstant.REPEAT_WEEKLY
            ? endDate?.slice(0, 10)
            : startDate?.slice(0, 10),
        teamId: teamId,
        repeat: repeats,
      };
      addRequest(data);
    }
    onClose();
  };

  /**
   * Handle change startDate
   * @param date
   */
  const handleStartDateChange = (date: string) => {
    if (date) {
      const dateTime = new Date(date);
      if (isWeekend(dateTime)) {
        setError(t("plan.addEventDialog.errorDate"));
        return;
      } else {
        setStartDate(date);
        setError("");

        if (new Date(endDate) < new Date(date)) {
          setEndDate(date);
        }
      }
    }
  };

  /**
   * Handle change endDate
   * @param date
   */
  const handleEndDateChange = (date: string) => {
    if (date) {
      const dateTime = new Date(date);
      if (isWeekend(dateTime)) {
        setError(t("plan.addEventDialog.errorDate"));
        return;
      } else if (new Date(date) >= new Date(startDate)) {
        setError("");
        setEndDate(date);
      }
    }
  };

  /**
   * handle change repeat
   * @param event
   */
  const handleRepeatsChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setRepeats(value);
    if (value === requestConstant.REPEAT_ONCE) {
      if (startDate) {
        const dateTime = new Date(startDate);
        if (isWeekend(dateTime)) {
          setError(t("plan.addEventDialog.errorDate"));
          return;
        }
      } else {
        setEndDate(startDate);
      }
    } else {
      if (selectedDate) {
        const dateTime = new Date(selectedDate);
        if (isWeekend(dateTime)) {
          setError(t("plan.addEventDialog.errorDate"));
          return;
        }
      } else {
        setEndDate(selectedDate);
      }
    }
  };

  /**
   * handle change type request
   * @param event
   */
  const handleTypeRequestChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setTypeRequest(value);
  };

  /**
   * handle change team
   * @param event
   */
  const handleChangeTeam = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setTeamId(value);
  };

  /**
   * handle change fixdays
   * @param event
   */
  const handleChangeFixedDays = (event: React.ChangeEvent<any>) => {
    const selectedItems = event.target.value as string[];
    setFixedHomeDays(selectedItems);
  };

  /**
   * handle change previous home days
   * @param event
   */
  const handleChangePreviousHomeDays = (event: React.ChangeEvent<any>) => {
    const selectedItems = event.target.value as string[];
    setPreviousHomeDays(selectedItems);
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
          {t("plan.addEventDialog.title")}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label={t("plan.addEventDialog.labelDescription")}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>{t("plan.addEventDialog.type")}</InputLabel>
            <Select
              value={typeRequest}
              onChange={handleTypeRequestChange}
              label={t("plan.addEventDialog.type")}
              fullWidth
            >
              <MenuItem value={requestConstant.teleworking}>
                {t("listRequest.requestType.teleworking")}
              </MenuItem>
              <MenuItem value={requestConstant.CHANGE_TELEWORKING_DAYS}>
                {t("listRequest.requestType.changeTeleworking")}
              </MenuItem>
              <MenuItem value={requestConstant.REQUEST_WORKING_IN_OFFICE}>
                {t("listRequest.requestType.workingInOffice")}
              </MenuItem>
              {isAccessGrantedSwitchingTeams && (
                <MenuItem value={requestConstant.SWITCHING_TEAMS}>
                  {t("listRequest.requestType.switchingTeams")}
                </MenuItem>
              )}
            </Select>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel> {t("plan.addEventDialog.repeat")}</InputLabel>
            <Select
              disabled={selectWeeklyDirectly}
              value={repeats}
              onChange={handleRepeatsChange}
              label="Repeats"
              fullWidth
            >
              <MenuItem value={requestConstant.REPEAT_ONCE}>
                {t("plan.addEventDialog.once")}
              </MenuItem>
              <MenuItem value={requestConstant.REPEAT_WEEKLY}>
                {t("plan.addEventDialog.weekly")}
              </MenuItem>
            </Select>
          </FormControl>

          {typeRequest === requestConstant.SWITCHING_TEAMS && (
            <>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>{t("plan.addEventDialog.selectTeam")}</InputLabel>
                <Select
                  value={teamId}
                  onChange={handleChangeTeam}
                  label={t("plan.addEventDialog.selectTeam")}
                  fullWidth
                >
                  {filtredTeams &&
                    filtredTeams.map((team) => {
                      return <MenuItem value={team.id}>{team.name}</MenuItem>;
                    })}
                </Select>
              </FormControl>
            </>
          )}
          {typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS && (
            <FormControl fullWidth>
              <Select
                multiple
                required={
                  typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS
                }
                value={previousHomeDays}
                onChange={handleChangePreviousHomeDays}
                placeholder={t("plan.addEventDialog.selectDaysToChange")}
                displayEmpty={true}
                renderValue={(selected: string[]) => {
                  if (selected?.length === 0 || !selected) {
                    return (
                      <Typography color={"gray"}>
                        {t("plan.addEventDialog.selectDaysToChange")}
                      </Typography>
                    );
                  }
                  return (
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {selected
                        .map((value) => weekDaysTranslated(value))
                        .join(", ")}
                    </div>
                  );
                }}
                sx={{ mb: 2 }}
              >
                <MenuItem value="">
                  <em>{t("plan.addEventDialog.selectDaysToChange")}</em>
                </MenuItem>
                {getWeekDays().map((day) => (
                  <MenuItem key={day.value} value={day.value}>
                    {weekDaysTranslated(day.value)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {showEndDateAndSelectWeekDays && showSelectDays && (
            <FormControl fullWidth>
              <Select
                multiple
                required={showEndDateAndSelectWeekDays && showSelectDays}
                value={fixedHomeDays}
                onChange={handleChangeFixedDays}
                placeholder={t("plan.addEventDialog.maxSelectDays")}
                displayEmpty={true}
                renderValue={(selected: string[]) => {
                  if (selected?.length === 0 || !selected) {
                    return (
                      <Typography color={"gray"}>
                        {t("plan.addEventDialog.maxSelectDays")}
                      </Typography>
                    );
                  }
                  return (
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {selected
                        .map((value) => weekDaysTranslated(value))
                        .join(", ")}
                    </div>
                  );
                }}
                sx={{ mb: 2 }}
              >
                <MenuItem value="">
                  <em>{t("plan.addEventDialog.maxSelectDays")}</em>
                </MenuItem>
                {getWeekDays().map((day) => (
                  <MenuItem key={day.value} value={day.value}>
                    {weekDaysTranslated(day.value)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          <TextField
            type="date"
            label={t("plan.addEventDialog.startDate")}
            value={startDate}
            onChange={(e) => handleStartDateChange(e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
            inputProps={
              typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS
                ? {
                    min: convertDate(startOfMonth.toString()), // Start of the month
                    max: convertDate(endOfMonth.toString()), // End of the month
                  }
                : { min: selectedDate }
            }
            required={true}
            sx={{ mb: 2 }}
            error={!!error}
            helperText={error}
          />
          {showEndDateAndSelectWeekDays && (
            <TextField
              type="date"
              label={t("plan.addEventDialog.endDate")}
              required={showEndDateAndSelectWeekDays}
              value={endDate}
              onChange={(e) => handleEndDateChange(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }}
              inputProps={
                typeRequest === requestConstant.CHANGE_TELEWORKING_DAYS
                  ? {
                      min:
                        convertDate(startDate.toString()) ||
                        convertDate(startOfMonth.toString()), // Start date or start of the month
                      max: convertDate(endOfMonth.toString()), // End of the month
                    }
                  : { min: startDate }
              }
              sx={{ mb: 2 }}
              error={!!error}
              helperText={error}
            />
          )}
          <Box
            display={"flex"}
            justifyContent={"flex-end"}
            alignItems={"center"}
            columnGap={1}
          >
            <Button
              type="button"
              variant="contained"
              color="primary"
              onClick={onClose}
            >
              {t("plan.addEventDialog.btnCancel")}
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              sx={{ mr: 2 }}
            >
              {t("plan.addEventDialog.btnSave")}
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default EventModal;
