// login commands
Cypress.Commands.add('loginUI', (email, password) => {
  cy.get('#email').clear().type(email);
  cy.get('#password').clear().type(password);
  cy.get('.btn').click();
});

// signup commands
Cypress.Commands.add('fillSignupForm', (name, dob, countryCode, phone, email, gender='male') => {
  cy.get('#username').clear().type(name);
  cy.get('.gender-option').within(() => {
    cy.get(`input[name="gender"][value="${gender}"]`).check({ force: true });
  });
  cy.get('#dob').clear().type(dob);
  cy.get('.phone-field select').select(countryCode);
  cy.get('#phone').clear().type(phone);
  cy.get('#email').clear().type(email).blur();
});

// set password
Cypress.Commands.add('fillPasswordForm', (password, confirmPassword) => {
  cy.get('#password').clear().type(password);
  cy.get('#confirmpassword').clear().type(confirmPassword);
});

// Navigate to Forgot Password page
Cypress.Commands.add('visitForgotPassword', () => {
  cy.visit('/');
  cy.get('span.forgot-password').click();
  cy.url().should('include', '/forgot-password');
});

// Request Password Reset
Cypress.Commands.add('requestPasswordReset', (email) => {
  cy.get('#email').clear().type(email);
  cy.get('.btn').contains('Send').click();
});












// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })