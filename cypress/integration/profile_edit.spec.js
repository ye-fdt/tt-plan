import { login, logout} from '../utils'
/// <reference types="cypress" />

describe('Test edit profile feature', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })
    // http://localhost:3000/profileEdit/:id

    it('Should edit the current user profile', () => {
        /**
         * Login
         */
        login()

        /**
         * Link to profileView page
         */
        cy.wait(500)
        cy.get('#_toggleButton').click()
        cy.wait(500)
        cy.visit('/profile')
        cy.wait(500)

        /**
         * Choose profile edit from action menu
         */
        cy.get('[data-test="linkToEdit"]').click()
        cy.wait(500)

        /**
         * Test cancel button
         */
        cy.get('[data-test="cancel"]').click()
        cy.wait(500)
        cy.get('[data-test="linkToEdit"]').click()
        
        /**
         * Edit form content
         */
        cy.wait(500)
        cy.get('#_lastName')
         .type('ne', { delay: 100 })
        
        /**
         * Type fake current password to test response and submit 
         */
        cy.wait(500)
        cy.get('#_currentPassword')
         .type('azertyui', { delay: 100 }).should('have.value', 'azertyui')
        cy.get('[data-test="submit"]').click()
        cy.wait(2000)  

         /**
         * Type correct current password to test response and submit 
         */
        cy.wait(500)
        cy.get('#_currentPassword')
         .clear()
         .type('12345678', { delay: 100 }).should('have.value', '12345678')
        cy.get('[data-test="submit"]').click()
        cy.wait(2000)  

        /**
         * Logout
         */
        logout()
    })
})
