import { login, logout } from '../utils'

/// <reference types="cypress" />

describe('Test note list component', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    // http://localhost:3000/notes
    it('Should load more notes on click button', () => {
        /**
         * Login
         */
        login()

        /**
         * Link to noteView page
         */
        cy.get('[data-test="loadMore"]').click()
        cy.wait(1000)
        cy.get('[data-test="loadMore"]').click()
        cy.wait(500)

        /**
         * Logout
         */
        logout()
    })
})
