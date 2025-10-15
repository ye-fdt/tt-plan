export const roomAddAddFrenshVersion = {
  title: "Ajouter une salle",
  form: {
    name: {
      label: "Nom",
      validations: {
        minlength: "Nom trop court",
      },
    },
    save: "Enregistrer",
    cancel: "Annuler",
  },
  alert: {
    success: "Salle ajoutée avec succès",
    error: "Essayez-le une fois, peut-être que quelque chose ne va pas",
    cantAdd: "Impossible d'ajouter cette salle",
  },
};
