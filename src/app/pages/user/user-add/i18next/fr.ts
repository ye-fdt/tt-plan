export const userAddFrenshVersion = {
  title: "Ajouter un utilisateur",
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
        exist: "Adresse email existe déjà.",
      },
    },
    roles: {
      label: "Rôles *",
      placeholder: "Choisissez Rôle(s)",
      validations: {
        email: "Rôle est obligatoire",
      },
    },
    teamType: {
      label: "Type de l'équipe",
      placeholder: "Choisissez un type d'équipe",
    },
    team: {
      label: "Équipe",
      placeholder: "Choisissez une équipe",
    },
    save: "Sauvegarder",
    cancel: "Annuler",
  },
  alert: {
    success: "Utilisateur ajoutée effectué avec succès",
    errors: {
      email: "Adresse email déjà utilisé",
    },
  },
};
