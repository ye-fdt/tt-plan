export const resetPasswordEnglishVersion = {
  title: "Change your password",
  form: {
    code: {
      label: "Code",
      validations: {
        minlength: "The code must be at least 6 number",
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
    passwordConfirm: {
      label: "Confirm password",
      validations: {
        minlength: "Confirm password is too short",
        identical: "Passwords must match",
      },
    },
    submit: "Validate",
  },
  goBack: "Return to connect",
  alert: {
    success: "Password successfully changed",
    error: "An error happened, re-enter your password again",
  },
};
