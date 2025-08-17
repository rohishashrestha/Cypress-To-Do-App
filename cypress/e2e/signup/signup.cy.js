describe('Signup Page Tests', () => {
  let signupData;

  before(() => {
    cy.fixture('signup/signup_data').then((data) => {
      signupData = data;
    });
  });

  beforeEach(() => {
    cy.visit('/');
    cy.get('.create-account').click();
    cy.get('form.container-signup-form').should('be.visible');
  });

  afterEach(() => {
    cy.log('--- Test Case Finished ---');
  });

  after(() => {
    cy.log('--- Signup Tests End ---');
  });

// Empty field validation
  it('should show required errors when all fields are empty', () => {
    cy.get('#username').clear();
    cy.get('input[name="gender"]').each(($el) => {
        cy.wrap($el).should('not.be.checked');
        });
    cy.get('#dob').clear();
    cy.get('#phone').clear();
    cy.get('#email').clear().blur();
    cy.get('.btn').should('be.disabled');
    cy.contains('Username is required').should('be.visible');
    // cy.contains('Gender is required').should('be.visible');
    cy.contains('Date of Birth is required').should('be.visible');
    cy.contains('Phone is required').should('be.visible');
    cy.contains('Email is required').should('be.visible');
  });

// Gender validation 
it('should allow changing gender', () => {
  cy.get('form.container-signup-form').within(() => {
    cy.get('input[name="gender"]').should('have.length', 3);
    // Check that none are selected by default
    cy.get('input[name="gender"]').each(($el) => {
      cy.wrap($el).should('not.be.checked');
    });
    // Change selection and assert
    cy.get('input[name="gender"][value="male"]').check().should('be.checked');
    cy.get('input[name="gender"][value="female"]').check().should('be.checked');
    cy.get('input[name="gender"][value="others"]').check().should('be.checked');
  });
});


// invalid inputs
  it('should show errors for invalid phone and email', () => {
    signupData.invalidUsers.forEach(user => {
    cy.fillSignupForm(user.name, user.dob, user.countryCode, user.phone, user.email, user.gender);

    //for email
    cy.contains('Invalid Pattern').should('be.visible');
    //for phone
    cy.get('form.container-signup-form').within(() => {
      if (user.phone.length !== 10 || /\D/.test(user.phone)) {
        cy.contains('Please enter a valid phone number').should('be.visible');
      }
    // for future dates
    const today = new Date().toISOString().split('T')[0];
     if (user.dob > today) {
      cy.get('.btn').should('be.disabled');
     }
    });
    });
  });

// valid inputs 
  it('should enable Next button and should redirect to set password page', () => {
    signupData.validUsers.forEach(user => {
      cy.fillSignupForm(user.name, user.dob, user.countryCode, user.phone, user.email, user.gender);
      cy.get('.btn').should('not.be.disabled');
      cy.get('.btn').click();
      cy.contains('Welcome To TODO App').should('be.visible');
      cy.get('p.container-password-info').should('be.visible');

      // Reset page for next valid user
      cy.visit('/');
      cy.get('.create-account').click();
      cy.get('form.container-signup-form').should('be.visible');
    });
  });

  // navigation to login page
  it('should navigate to login page', () => {
    cy.get('.-login').click();
    cy.url().should('include', '/login');
  });
});
