export const editTeamFrenshVersion = {
  title: "Modifier les données personnelles de l'équipe :",
  form: {
    name: {
      label: "Nom",
      validations: {
        minlength: "Nom trop court",
      },
    },
    type: {
      label: "Type",
      placeholder: "Choisissez un type de demande",
    },
    users: {
      label: "Membres de l'équipe",
      placeholder: "Choisissez un ou plusieurs utilisateurs",
    },
    save: "Sauvegarder",
    cancel: "Annuler",
  },
  alert: {
    success: "Équipe modifié avec succès",
    error: "Essayez-le une fois, peut-être que quelque chose ne va pas",
    teamNotFound: "Impossible d'obtenir l'équipe",
  },
};
