
// signup commands
export const fillSignupForm = (user) => {
  cy.get('#username').clear().type(user.name);
  cy.get(`input[name="gender"][value="${user.gender || 'male'}"]`).check({ force: true });
  cy.get('#dob').clear().type(user.dob);
  cy.get('.phone-field select').select(user.countryCode);
  cy.get('#phone').clear().type(user.phone);
  cy.get('#email').clear().type(user.email).blur();
};


