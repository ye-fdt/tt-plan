import { login, logout} from '../utils'

/// <reference types="cypress" />

describe('Test login and logout features', () => {
    /**
     * Trigger before each test in the block describe
     */
    beforeEach(() => {
        cy.visit('/')
    })

    // http://localhost:3000/login
    it('Should connect to the application and logout the session', () => {
        /**
         * Login
         */
        login()

        /**
         * Logout
         */
        logout()
    })
})
