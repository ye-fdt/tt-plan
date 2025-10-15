export const editTeamEnglishVersion = {
  title: "Edit team personal data:",
  form: {
    name: {
      label: "Name",
      validations: {
        minlength: "Name too short",
      },
    },
    type: {
      label: "Type",
      placeholder: "Choose a request type",
    },
    users: {
      label: "Team member",
      placeholder: "Choose one or more users",
    },
    save: "Save",
    cancel: "Cancel",
  },
  alert: {
    success: "Team modified successfully",
    error: "Try it once, maybe something is wrong",
    teamNotFound: "Unable to get team",
  },
};
