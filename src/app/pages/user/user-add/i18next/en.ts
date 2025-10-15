export const userAddEnglishVersion = {
  title: "Add new user",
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
      label: "Roles *",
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
    success: "User Added successfully",
    errors: {
      email: "Email already used",
    },
  },
};
