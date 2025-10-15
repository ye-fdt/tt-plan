export const userEditEnglishVersion = {
  title: "Modify personal information of user :",
  form: {
    firstName: {
      label: "First name",
      validations: {
        minlength: "First name is too short",
      },
    },
    lastName: {
      label: "Last name",
      validations: {
        minlength: "Last name is too short",
      },
    },
    email: {
      label: "Email",
      validations: {
        email: "Email is not valid",
        exist: "Email already exists.",
      },
    },
    roles: {
      label: "Roles",
      placeholder: "Choose Role(s)",
      validations: {
        email: "Role is required",
      },
    },
    teamType: {
      label: "Team Type",
      placeholder: "Choose a team type",
    },
    team: {
      label: "Team",
      placeholder: "Choose a Team",
    },
    save: "Save",
    cancel: "Cancel",
  },
  alert: {
    success: "User successfully modified",
    error: "Try it once, maybe something seems to be incorrect",
    userNotFound: "Cannot get the user",
  },
};
