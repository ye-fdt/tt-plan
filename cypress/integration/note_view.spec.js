import { login, logout } from '../utils'

/// <reference types="cypress" />

describe('Test note view component', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    // http://localhost:3000/note/:id
    it('Should access to noteView page and test components', () => {
        /**
         * Login
         */
        login()
        /**
         * Link to noteView page
         */
        cy.get("#_linkToView").click()
        cy.wait(500)

        /**
         * Test back button
         */
        cy.get('[data-test="backButton"]').click()
        cy.wait(500)
        cy.get("#_linkToView").click()
        cy.wait(500)

        /**
         * Test action menu "open and close"
         */
        cy.get('[data-test="iconButton"]').click()
        cy.wait(2000)
        cy.get('[data-test="closeIconButton"]').click()
        cy.wait(1000)

        /**
         * See note details "open and close"
         */
        cy.get('[data-test="showMore"]').click()
        cy.wait(2000)
        cy.get('[data-test="showMore"]').click()
        cy.wait(1000)

        /**
         * Logout
         */
        logout()
    })
})
