import { login, logout} from '../utils'
/// <reference types="cypress" />

describe('Test edit note feature and component', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    /**
     * Link to note edit page
     */
    const handleNoteEdit = () => {
        cy.get('[data-test="iconButton"]').click()
        cy.wait(500)
        cy.get('[data-test="linkToEdit"]').click()
        cy.wait(500)
    }
    // http://localhost:3000/noteEdit/:id

    it('Should edit the current note', () => {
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
         * Open action menu and choose edit option
         */
        handleNoteEdit()

        /**
         * Test back button
         */
        cy.get('[data-test="back"]').click()
        cy.wait(500)
        handleNoteEdit()

        /**
         * Test cancel button
         */
        cy.get('[data-test="cancel"]').click()
        cy.wait(500)
        handleNoteEdit()

        /**
         * Edit form content
         */
        cy.get('#_title')
            .type(' number two', { delay: 100 })
            .clear()
            .type('My new note title', { delay: 100 }).should('have.value', 'My new note title')
        cy.window()
            .then(win => {
                win.CKEDITOR.instances.editor3.setData('<p>Some other editor data.</p>');
            })
        cy.wait(500)
        cy.get('[data-test="checkbox"]').click() 
        
        /**
         * Form submit
         */
        cy.get('[data-test="submit"]').click()
        cy.wait(2000)  
       
        /**
         * Logout
         */
        logout()
    })
})
