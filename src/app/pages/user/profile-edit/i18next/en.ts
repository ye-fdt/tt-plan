export const profileEditEnglishVersion = {
  title: 'Modify my personal informations',
  form: {
    firstName: {
      label: 'First name',
      validations: {
        minlength: 'First name is too short',
      },
    },
    lastName: {
      label: 'Last name',
      validations: {
        minlength: 'Last name is too short',
      },
    },
    email: {
      label: 'Email',
      validations: {
        email: 'Email is not valid',
      },
    },
    currentPassword: {
      label: 'Current password',
      validations: {
        minlength: 'Current password is too short',
      },
    },
    save: 'Save',
    cancel: 'Cancel',
  },

  actions: {
    changePwd: 'Change password',
    profile: 'My profile',
  },
  alert: {
    success: 'Profile successfully modified',
    error: 'Try it once, your password seems to be incorrect',
  },
}
