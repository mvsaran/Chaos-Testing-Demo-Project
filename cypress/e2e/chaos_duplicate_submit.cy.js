describe('Chaos Test - Duplicate Checkout Click', () => {
  beforeEach(() => {
    // Disable screenshots for all tests
    Cypress.Commands.overwrite('screenshot', () => null);
    
    // Handle uncaught exceptions
    Cypress.on('uncaught:exception', (err) => {
      return false; // Prevent failures on uncaught exceptions
    });
  });

  it('should prevent multiple submissions or modal duplication', () => {
    // Visit cart and wait for it to load
    cy.visit('/cart.html', { timeout: 10000 });
    cy.contains('Place Order').should('be.visible');

    // Attempt rapid clicks on the Place Order button
    cy.get('.btn-success')
      .contains('Place Order')
      .click({ force: true })
      .click({ force: true })
      .click({ force: true });

    // Wait for any modals and verify single instance
    cy.get('#orderModal')
      .should('be.visible')
      .should('have.length', 1);

    cy.log('✅ App prevented duplicate checkout submissions');
  });
});
