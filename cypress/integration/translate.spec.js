import { login, logout} from '../utils'
/// <reference types="cypress" />

describe('Test translate feature', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })
    // http://localhost:3000/profileEdit/:id

    it('Should translate the app ', () => {
        /**
         * Login
         */
        login()

        /**
         * Open languages list 
         */
        cy.wait(500)
        cy.get('[data-test="flagMenu"]').click()
        cy.wait(1000)

        /**
         * Choose english language
         */
        cy.get('[data-test="en"]').click()
        cy.wait(500)

        /**
         * Basculate to frensh language
         */
        cy.get('[data-test="flagMenu"]').click()
        cy.wait(1000)
        cy.get('[data-test="fr"]').click()
        cy.wait(500)

        /**
         * Choose english language 
         */
        cy.get('[data-test="flagMenu"]').click()
        cy.wait(1000)
        cy.get('[data-test="en"]').click()
        cy.wait(1000)

        /**
         * Logout
         */
        logout()
    })
})
