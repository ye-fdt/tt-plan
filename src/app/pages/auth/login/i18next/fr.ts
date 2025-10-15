export const loginFrenshVersion = {
  title: "Connectez-vous à votre compte",
  form: {
    email: {
      label: "Email",
      validations: {
        minlength: "Adresse email trop court",
        email: "Adresse email invalide",
      },
    },
    password: {
      label: "Mot de passe",
      validations: {
        minlength: "Mot de passe trop court",
      },
    },
    submit: "Se connecter",
  },
  askForAccount: "Vous n'avez pas de compte?",
  goToRegister: "Créer un compte",
  goToForgotPassword: "Mot de passe oublié?",
  alert: {
    error: "Votre mot de passe ou email est incorrect",
  },
};
