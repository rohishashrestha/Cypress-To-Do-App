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

//login with session
Cypress.Commands.add('loginWithSession', () => {
  cy.session('admin-session', () => {
    cy.visit('/'); // visit login page
    cy.get('#email').type(Cypress.env('validemail'));
    cy.get('#password').type(Cypress.env('validpassword'));
    cy.get('.btn').click();
    cy.window().its('localStorage.token').should('exist');
  });
});

// login with API session
Cypress.Commands.add('loginWithApiSession', () => {
  cy.request({
    method: 'POST',
    url: '/api/login',
    body: {
      email: Cypress.env('validemail'),
      password: Cypress.env('validpassword')
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('token');
// wait until token appears in localStorage
    window.localStorage.setItem('token', response.body.token);
    cy.visit('/'); 
  });
});

// Create Task Command
Cypress.Commands.add('createTask', (taskObject) => {
  cy.get('button').contains('Create new task').click();
  cy.get('input[placeholder="Enter task name"]').type(taskObject.title);
  cy.get('mat-select[formcontrolname="list"]').click({ force: true });
  cy.get('mat-option').contains(taskObject.list).click();
  cy.get('mat-select[formcontrolname="priority"]').click({ force: true });
  cy.get('mat-option').contains(taskObject.priority).click();
  cy.get('input[placeholder="Choose date and time"]').type(taskObject.dueDate);
  cy.get('button').contains('Add Task').should('not.be.disabled').click();
});


// create new list 
Cypress.Commands.add('createList', (listName) => {
  cy.get('button').contains('Create new list').click();
  cy.get('input[placeholder="Enter list name"]').type(listName).blur();
  cy.wait(500);
  cy.get('button').contains('Add List').click();
});


// login with api with session
Cypress.Commands.add('loginByAPI', () => {
  const email = Cypress.env('userEmail');
  const password = Cypress.env('userPassword');

  cy.session([email, password], () => {
    //Get login page to extract CSRF token
    cy.request('https://erptest.bajratechnologies.com/web/login').then((resp) => {
      const tokenMatch = /csrf_token:\s*"([^"]+)"/.exec(resp.body);
      const csrfToken = tokenMatch ? tokenMatch[1] : null;

      expect(csrfToken, 'CSRF token should exist').to.not.be.null;

      //Submit login form
      cy.request({
        method: 'POST',
        url: 'https://erptest.bajratechnologies.com/web/login',
        form: true,
        body: {
          csrf_token: csrfToken,
          login: email,
          password: password,
          redirect: '/'
        }
      }).then((response) => {
        expect([200, 303]).to.include(response.status);
      });
    });
  });
});