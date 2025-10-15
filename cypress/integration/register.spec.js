/// <reference types="cypress" />

describe('Test register features', () => {   

    // http://localhost:3000/register

    it('Should register a new user', () => {
        cy.visit('/')

        /**
         * Link to register page
         */
        cy.wait(1000)
        cy.get('[data-test="register"]').click()
        cy.wait(500)

        /**
         * Add form content
         */
        cy.get("#_email")
         .type('test@test.com', { delay: 50 }).should('have.value', 'test@test.com')
        cy.get("#_username")
         .type('testUsername', { delay: 50 }).should('have.value', 'testUsername')
        cy.get("#_lastName")
         .type('testLastname', { delay: 50 }).should('have.value', 'testLastname')
        cy.get("#_firstName")
         .type('testFirstName', { delay: 50 }).should('have.value', 'testFirstName')
        cy.get("#_password")
         .type('12345678', { delay: 50 }).should('have.value', '12345678')
        cy.get("#_confirmPassword")
         .type('12345678', { delay: 50 }).should('have.value', '12345678')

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
