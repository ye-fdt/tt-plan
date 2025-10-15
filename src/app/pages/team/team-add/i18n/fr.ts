export const teamAddFrenshVersion = {
  title: "Ajouter une équipe",
  form: {
    name: {
      label: "Nom",
      validations: {
        minlength: "Nom trop court",
      },
    },
    type: {
      label: "Type",
      placeholder: "Choisissez un type",
    },
    users: {
      label: "Membres de l'équipe",
      placeholder: "Choisissez un ou plusieurs utilisateur",
    },
    bgColor: "Choisissez une couleur pour cette équipe",
    save: "Sauvegarder",
    cancel: "Annuler",
  },
  alert: {
    success: "Équipe ajoutée avec succès",
    error: "Essayez-le une fois, peut-être que quelque chose ne va pas",
    cantAddTeam: "Impossible d'ajouter une équipe",
  },
};
