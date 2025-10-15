/// <reference types="cypress" />

describe('Test forgot password feature', () => {

    // http://localhost:3000/register

    it('Should send email to change password', () => {
        cy.visit('/')

        /**
         * Link to register page
         */
        cy.wait(1000)
        cy.get('[data-test="_forgotPassword"]').click()
        cy.wait(500)

        /**
         * Add form content
         */
        cy.get("#_email")
            .type('test@test.com', { delay: 50 }).should('have.value', 'test@test.com')

        /**
         * Form submit
         */
        cy.get('[data-test="submit"]').click()
        cy.wait(2000)
    })
    it('Check mail catcher', () => {
        cy.visit('http://localhost:1080/')
        cy.request('http://localhost:1080/')
        .its('body').get('tbody').click()        
    })
})
