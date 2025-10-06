describe('Chaos Test - Network Failure During Checkout', () => {
  beforeEach(() => {
    // Intercept API calls before the test starts
    cy.intercept('POST', '**/viewcart', {
      statusCode: 500,
      body: { message: 'Internal Server Error - Chaos Simulation' },
      delay: 100
    }).as('chaosFailure');

    cy.intercept('POST', '**/check', {
      statusCode: 500,
      body: { message: 'Internal Server Error - Chaos Simulation' },
      delay: 100
    });
  });

  it('should simulate 500 error and verify app behavior', () => {
    cy.visit('/');

    // Login
    cy.get('#login2').click();
    cy.get('#loginusername').type('testuser');
    cy.get('#loginpassword').type('testpass');
    cy.get("button[onclick='logIn()']").click();
    cy.wait(1000);

    // Close login modal with improved handling
    cy.get('#logInModal').then(($modal) => {
      if ($modal.is(':visible')) {
        cy.wrap($modal).invoke('hide');
        cy.wait(1000); // Wait for modal to fully hide
      }
    });

    // Navigate to cart and verify
    cy.get('#cartur', { timeout: 15000 })
      .should('be.visible')
      .click({ force: true });
    cy.url().should('include', 'cart.html');
    cy.wait(2000); // Wait for cart page to load
    
    // Store initial modal count with improved error handling
    let initialModalCount;
    cy.get('.modal', { timeout: 10000 }).then($modals => {
      initialModalCount = $modals.length;
    });

    // Attempt checkout with improved error handling
    cy.contains('Place Order', { timeout: 15000 })
      .should('be.visible')
      .click({ force: true });
    
    // Verify error handling
    cy.wait('@chaosFailure', { timeout: 10000 })
      .its('response.statusCode')
      .should('eq', 500);

    // Verify no new modals appeared
    cy.get('.modal').then($modals => {
      expect($modals.length).to.equal(initialModalCount);
    });
    
    cy.log('✅ App handled server failure gracefully');
  });
});
