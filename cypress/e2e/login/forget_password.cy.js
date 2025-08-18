describe('Forgot Password Page Tests', () => {
  let forgetData;

  before(() => {
    cy.fixture('login/forget_password').then((data) => {
      forgetData = data;
    });
  });

  beforeEach(() => {
    cy.visitForgotPassword();
  });

  afterEach(() => {
    cy.log('--- Test Case Finished ---');
  });

  after(() => {
    cy.log('--- Forgot Password Tests End ---');
  });

   // Empty email validation
  it('should show error when email is empty', () => {
    cy.get('#email').clear().blur();
    cy.get('.btn').should('be.disabled');
    cy.contains('Email is required').should('be.visible');
  });

  // Invalid email validation
  it('should show error for invalid email format', () => {
    cy.get('input#email').clear().type(forgetData.invalidEmail).blur();
    cy.get('button.btn').should('be.disabled');
    cy.contains('Invalid Pattern').should('be.visible');
 });

  // Unregistered email validation
  // Doesnot shows the error for unregistered email
  it('should show error for unregistered email', () => {
    cy.requestPasswordReset(forgetData.unregisteredEmail);
    cy.contains('Email not found').should('be.visible');
  });

  // Valid email flow
  it('should show success modal when valid email is submitted', () => {
    cy.requestPasswordReset(Cypress.env('validemail'));
    cy.contains('Email has been sent!').should('be.visible');
    cy.contains('Please check your inbox').should('be.visible');
  });

  // Navigation back to login
  it('should navigate back to login page after email is sent', () => {
    cy.requestPasswordReset(Cypress.env('validemail'));
    cy.get('.mat-focus-indicator').click(); 
    cy.url().should('include', '/login');
  });
});


