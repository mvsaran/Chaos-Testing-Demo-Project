describe('Chaos Test - Latency Injection', () => {
  it('should handle slow checkout gracefully', () => {
    // Visit home page
    cy.visit('/', { timeout: 30000 });
    
    // Setup latency simulation for checkout
    cy.intercept('POST', '**/check', (req) => {
      req.continue((res) => {
        return new Promise(resolve => setTimeout(() => resolve(res), 2000));
      });
    }).as('slowCheckout');

    // Navigate to cart
    cy.get('#cartur', { timeout: 10000 }).click();
    cy.url().should('include', 'cart.html');

    // Wait for cart to load
    cy.get('.table').should('be.visible');

    // Click Place Order
    cy.contains('Place Order').click();

    // Wait for simulated slow response
    cy.wait('@slowCheckout', { timeout: 10000 });

    // Verify modal appears after delay
    cy.get('#orderModal').should('be.visible');

    cy.log('✅ App handled slow checkout gracefully');
  });
});
