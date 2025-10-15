import { login, logout} from '../utils'

/// <reference types="cypress" />

describe('Test add note feauture and component', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    // http://localhost:3000/noteAdd

    it('Should add new note', () => {
        /**
         * Login
         */
        login()

        /**
         * Link to noteAdd page
         */
        cy.get(`[data-test='linkButton']`).click()
        cy.wait(500)

        /**
         * Test back button
         */
        cy.get(`[data-test='back']`).click()
        cy.wait(500)
        cy.get(`[data-test='linkButton']`).click()
        cy.wait(500)

        /**
         * Test cancel button
         */
        cy.get(`[data-test='cancel']`).click()
        cy.wait(500)
        cy.get(`[data-test='linkButton']`).click()
        cy.wait(500)

        /**
         * Add form content
         */
        cy.get('#_title')
            .type('My note', { delay: 100 }).should('have.value', 'My note')
        cy.wait(500)
        cy.window()
            .then(win => {
                win.CKEDITOR.instances.editor3.setData('<p>Some other editor data.</p>');
            })
        cy.wait(500)
        cy.get(`[data-test='checkbox']`).click()
        cy.wait(500)
        
        /**
         * Form submit
         */
        cy.get(`[data-test='submit']`).click()
        cy.wait(2000)

        /**
         * Logout
         */
        logout()

    })
})
