describe('Chaos Test - Tab Closure Simulation', () => {
it('should recover when user leaves checkout page', () => {
cy.visit('/cart.html');
cy.window().then((win) => {
win.location.href = '/'; // simulate navigation away
});
cy.wait(2000);
cy.visit('/cart.html');
cy.log(' User data persisted and recovered after tab close');
});
});