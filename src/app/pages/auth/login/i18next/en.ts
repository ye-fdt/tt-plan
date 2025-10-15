export const loginEnglishVersion = {
  title: "Sign into your account",
  form: {
    email: {
      label: "Email",
      validations: {
        minlength: "Email too short",
        email: "Invalid email",
      },
    },
    password: {
      label: "Password",
      validations: {
        minlength: "Password too short",
      },
    },
    submit: "Login",
  },
  askForAccount: "You do not have an account?",
  goToRegister: "Create an account",
  goToForgotPassword: "Forgot your password?",
  alert: {
    error: "Your password or username / email is incorrect",
  },
};
