export const teamAddEnglishVersion = {
  title: "Add new team",
  form: {
    name: {
      label: "Name",
      validations: {
        minlength: "Name too short",
      },
    },
    type: {
      label: "Type",
      placeholder: "Choose a type",
    },
    users: {
      label: "Team members",
      placeholder: "Choose one or more users",
    },
    bgColor: "Pick a Color for this Team",
    save: "Save",
    cancel: "Cancel",
  },
  alert: {
    success: "Team added successfully",
    error: "Try it once, maybe something is wrong",
    cantAddTeam: "Unable to add team",
  },
};
