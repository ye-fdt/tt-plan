export const changePasswordFrenshVersion = {
  title: "Changer mot de passe",
  form: {
    currentPassword: {
      label: "Ancien mot de passe",
      validations: {
        minlength: "Ancien mot de passe trop court",
        mustContains:
          "Le mot de passe doit contenir au moins un caractère majuscule, minuscule, un chiffre et un symbole.",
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
    confirmNewPassword: {
      label: "Confirmer mot de passe",
      validations: {
        minlength: "Confirmation du mot de passe actuel trop court",
        identical: "Les deux mots de passe ne sont pas identiques",
      },
    },
    save: "Valider",
  },
  goBack: "Retour vers profil",
  alert: {
    success: "Mot de passe modifié avec succès",
    error: "Votre ancien mot de passe est incorrect",
  },
};
