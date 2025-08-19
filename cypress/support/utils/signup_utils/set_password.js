
// set password
export const fillPasswordForm = (password, confirmPassword) => {
  cy.get('#password').clear().type(password);
  cy.get('#confirmpassword').clear().type(confirmPassword);
};


