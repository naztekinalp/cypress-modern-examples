describe('Example Test', () => {
  it('visits a page and asserts', () => {
    cy.visit('https://example.com')
    cy.contains('Example Domain')
  })
})
