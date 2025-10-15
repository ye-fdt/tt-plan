export const login = () => {
  cy.get('#_username')
    .type('goldenwind', { delay: 100 })
    .should('have.value', 'goldenwind')
  cy.get('#_password')
    .type('goldenwind', { delay: 100 })
    .should('have.value', 'goldenwind')
  cy.get(`[data-test='submit']`).click()
  cy.wait(1500)
}

export const logout = () => {
  cy.get(`[data-test='menu']`).click()
  cy.wait(500)
  cy.get(`[data-test='logout']`).click()
}
