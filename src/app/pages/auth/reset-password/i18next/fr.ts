export const resetPasswordFrenshVersion = {
  title: "Récupérer votre mot de passe!",
  form: {
    code: {
      label: "Code",
      validations: {
        minlength: "Le code doit être au moins 6 chiffres",
      },
    },
    newPassword: {
      label: "Nouveau mot de passe",
      validations: {
        minlength: "Nouveau mot de passe trop court",
        mustContains:
          "Le mot de passe doit contenir au moins un caractère majuscule, minuscule, un chiffre et un symbole.",
      },
    },
    passwordConfirm: {
      label: "Confirmation du mot de passe actuel",
      validations: {
        minlength: "Confirmation du mot de passe actuel trop court",
        identical: "Les deux mots de passe ne sont pas identiques",
      },
    },
    submit: "Valider",
  },
  goBack: "Revenir à la page de connexion",
  alert: {
    success: "Mot de passe modifié avec succès",
    error: "Une erreur est survenue, ressaisissez votre mot de passe",
  },
};
