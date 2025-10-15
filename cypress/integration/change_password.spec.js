import { login, logout} from '../utils'
/// <reference types="cypress" />

describe('Test change password feature', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })
    // http://localhost:3000/changePassword

    it('Should edit the current user password', () => {
        /**
         * Login
         */
        login()

        /**
         * Link to profileView page
         */
        cy.wait(500)
        cy.get(`#_toggleButton`).click()
        cy.wait(500)
        cy.visit('/profile')
        cy.wait(500)    

        /**
         * Choose change password from action menu
         */
        cy.wait(500)    
        cy.get(`[data-test='linkToChangePwd']`).click()
        cy.wait(500)    
               
        /**
         * Type fake current password to test response and submit 
         */
        cy.wait(500)
        cy.get('#_currentPassword')
         .type('azertyui', { delay: 100 }).should('have.value', 'azertyui')
        cy.get('#_newPassword')
         .type('12345678', { delay: 100 }).should('have.value', '12345678')
        cy.get('#_confirmPassword')
         .type('12345678', { delay: 100 }).should('have.value', '12345678')
        cy.get(`[data-test='submit']`).click()
        cy.wait(2000)  

         /**
         * Type correct current password to test response and submit 
         */
        cy.wait(500)
        cy.get('#_currentPassword')
         .clear()
         .type('12345678', { delay: 100 }).should('have.value', '12345678')       
        cy.get(`[data-test='submit']`).click()
        cy.wait(2000) 

        /**
         * Login with new password
         */
        login()

        /**
         * Logout
         */
        logout()
    })
})
