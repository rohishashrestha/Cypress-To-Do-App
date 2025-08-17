describe('Hosted ToDo App Login Tests', () => {
  let loginData;
  before(() => {
    cy.log('--- Login Tests Start ---');
    cy.fixture('login/login_data').then((data) => {
    loginData = data;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  afterEach(() => {
    cy.log('--- Test Case Finished ---');
  });

  after(() => {
    cy.log('--- Login Tests End ---');
  });

  it('should keep login button disabled when both fields are empty', () => {
    cy.get('#email').clear();
    cy.get('#password').clear();
    cy.get('.btn').should('be.disabled');
  });

  it('should show required field errors when trying to submit empty fields', () => {
    cy.get('#email').clear();
    cy.get('#password').clear();
    cy.get('.btn').click({ force: true });
    cy.contains('Email is required').should('be.visible');
    cy.contains('Password is required').should('be.visible');
  });


  it('should show "Invalid Pattern" for multiple invalid email formats', () => {
    loginData.invalidEmailFormats.forEach(invalidEmail => {
      cy.get('#email').clear().type(invalidEmail);
      cy.get('#password').clear().type(Cypress.env('validpassword'));
      cy.get('.btn').click({ force: true });
      cy.contains('Invalid Pattern').should('be.visible');
    });
  });


  it('should show error notification for multiple invalid credentials', () => {
      loginData.invalidCredentials.forEach(user => {
      const email = user.email === 'VALID_EMAIL' ? Cypress.env('validemail') : user.email;
      const password = user.password === 'VALID_PASSWORD' ? Cypress.env('validpassword') : user.password;

      cy.loginUI(email, password);

      cy.get('#toast-container .toast-error')
        .should('be.visible')
        .and('contain.text', 'User not found');

      // Check if the error notification disappears after a timeout
      cy.wait(6000);
      cy.get('#toast-container .toast-error').should('not.exist');
    });
   
  });


  it('should log in successfully with valid credentials', () => {
    cy.loginUI(Cypress.env('validemail'), Cypress.env('validpassword'));
    cy.contains('Overview').should('be.visible');
  });

  it('should navigate to Forgot Password page', () => {
    cy.get('span.forgot-password').click();
    cy.url().should('include', '/forgot-password');
  });

  it('should navigate to Create Account page', () => {
    cy.get('.create-account').click();
    cy.url().should('include', '/signup');
  });
 
});
