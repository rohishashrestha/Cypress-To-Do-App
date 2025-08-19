describe('Set Password Page Tests', () => {
  let passwordData;

  before(() => {
    cy.fixture('signup/password_data').then((data) => {
      passwordData = data;
    });
  });

  beforeEach(() => {
    cy.visit('/');
    cy.get('.create-account').click();
    cy.get('form.container-signup-form').should('be.visible');
    const user = passwordData.validUsers;
      cy.fillSignupForm(user.name, user.dob, user.countryCode, user.phone, user.email, user.gender);
      cy.get('.btn').should('not.be.disabled');
      cy.get('.btn').click();
      cy.url().should('include', '/set-password');
  });

  // invalid passwords 
  it('should show validation messages for invalid passwords', () => {
    passwordData.invalidPasswords.forEach(user => {
      cy.fillPasswordForm(user.password, user.confirmPassword);
      user.errors.forEach(err => {
        cy.contains(err).should('be.visible');
        cy.get('.btn').should('be.disabled');
      });
    });
  });

  // valid password
  
  it('should fill the password form with valid inputs', () => {
    cy.fillPasswordForm(Cypress.env('password'), Cypress.env('confirmPassword'));
  });

  it('should toggle show password', () => {
    cy.get('#password').should('have.attr', 'type', 'password');
    cy.get('#password').parent().find('.right-icon').click({ force: true });
    cy.get('#password').should('have.attr', 'type', 'text');
  });

  it('should toggle hide password', () => {
    cy.get('#password').parent().find('.right-icon').click({ force: true });
    cy.get('#password').should('have.attr', 'type', 'password');
  });

  it('should submit the form and show success message', () => {
    cy.get('.btn').should('not.be.disabled').click();
    cy.get('#toast-container')
      .should('be.visible')
      .and('contain.text', 'success');
    cy.url().should('include', '/login');
  });


  it('should navigate to Create Account page', () => {
    cy.get('.create-account').click();
    cy.url().should('include', '/signup');
  });
});



