export const profileEditFrenshVersion = {
  title: "Modifier mes données personnelles",
  form: {
    firstName: {
      label: "Prénom",
      validations: {
        minlength: "Prénom trop court",
      },
    },
    lastName: {
      label: "Nom",
      validations: {
        minlength: "Nom trop court",
      },
    },
    email: {
      label: "Email",
      validations: {
        email: "Adresse email invalide",
      },
    },
    currentPassword: {
      label: "Mot de passe actuel",
      validations: {
        minlength: "Mot de passe actuel trop court",
      },
    },
    save: "Sauvegarder",
    cancel: "Annuler",
  },
  actions: {
    changePwd: "Changer le mot de passe",
    profile: "Mon profil",
  },
  alert: {
    success: "Profil modifié avec succès",
    error: "Essayer une autrefois, votre mot de passe semble être incorrect",
  },
};
