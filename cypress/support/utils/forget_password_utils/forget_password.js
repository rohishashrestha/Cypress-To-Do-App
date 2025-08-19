// Navigate to Forgot Password page
export const visitForgotPassword = () => {
  cy.visit('/');
  cy.get('span.forgot-password').click();
  cy.url().should('include', '/forgot-password');
};

// Request password reset
export const requestPasswordReset = (email) => {
  cy.get('#email').clear().type(email);
  cy.get('.btn').contains('Send').click();
};
