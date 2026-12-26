describe('API Example', () => {
  it('creates a user', () => {
    cy.request('POST', '/api/users', { name: 'Test' })
      .its('status')
      .should('eq', 201)
  })
})
