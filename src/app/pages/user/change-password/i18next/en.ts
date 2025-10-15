export const changePasswordEnglishVersion = {
  title: "Change Password",
  form: {
    currentPassword: {
      label: "Old password",
      validations: {
        minlength: "Old password is too short",
        mustContains:
          "The old Password must contain at least one uppercase, lowercase character, number and symbol",
      },
    },
    newPassword: {
      label: "New password",
      validations: {
        minlength: "New password is too short",
        mustContains:
          "The password must contain at least one uppercase, lowercase character, number and symbol",
      },
    },
    confirmNewPassword: {
      label: "Confirm password",
      validations: {
        minlength: "Confirm password is too short",
        identical: "Passwords must match",
      },
    },
    save: "Validate",
  },
  goBack: "Back to profile",
  alert: {
    success: "Password successfully modified",
    error: "Your old password is incorrect",
  },
};
