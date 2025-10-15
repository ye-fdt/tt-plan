import { login, logout} from '../utils'

/// <reference types="cypress" />

describe('Test note delete feature', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    // http://localhost:3000/note/:id
    it('Should access to noteView page and delete the current note', () => {
        /**
         * Login
         */
        login()

        /**
         * Link to noteView page
         */
        cy.get('#_linkToView').click()
        cy.wait(500)
      
        /**
         * Open action menu and choose delete note
         */
        cy.get('[data-test="iconButton"]').click()
        cy.wait(500)      
        cy.get('[data-test="delete"]').click()
        cy.wait(2000)      

        /**
         * Logout
         */
        logout()
    })
})
