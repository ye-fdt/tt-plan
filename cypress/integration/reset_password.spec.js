/// <reference types="cypress" />

import { login, logout } from '../utils'

describe('Test edit profile feature', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/reset-password/SwBug3r3Y25aR3EWUaBesdYoZ0sCv9yIcxoqsh1NeYs')
    })
    // http://localhost:3000/profileEdit/:id

    it('Should reset password after sending an email', () => {     
     /**
      * Add form content
      */
      cy.get("#_password")
       .type('12345678', { delay: 50 }).should('have.value', '12345678')
      cy.get("#_passwordConfirm")
       .type('12345678', { delay: 50 }).should('have.value', '12345678')
      /**
        * Form submit
        */
        cy.get('[data-test="submit"]').click()

        /**
         * Login
         */
        login() 

        /**
         * Logout
         */
        logout()
    })
})
