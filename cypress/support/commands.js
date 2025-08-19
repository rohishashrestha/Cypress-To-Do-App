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


// login with api with session for erptest
Cypress.Commands.add('loginByAPI', () => {
  const email = Cypress.env('userEmail');
  const password = Cypress.env('userPassword');

  cy.session([email, password], () => {
    //Get login page to extract CSRF token
    cy.request('https://erptest.bajratechnologies.com/web/login').then((resp) => {
      const token = /csrf_token:\s*"([^"]+)"/.exec(resp.body);
      const csrfToken = token ? token[1] : null;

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


// login with api with session for local To Do app
Cypress.Commands.add('localAPI', () => {
  const email = Cypress.env('validEmail');
  const password = Cypress.env('validPassword');

  cy.session([email, password], () => {
    //Get login page to extract CSRF token
    cy.request('/web/login').then((resp) => {
      const token = /csrf_token:\s*"([^"]+)"/.exec(resp.body);
      const csrfToken = token ? token[1] : null;

      expect(csrfToken, 'CSRF token should exist').to.not.be.null;

      //Submit login form
      cy.request({
        method: 'POST',
        url: '/web/login',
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

// CREATE task
Cypress.Commands.add('createTask', () => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.task/create_task',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: {
  "jsonrpc": "2.0",
  "method": "call",
  "params": {
    "args": [
      "Cypress Task",
      "569",
      "3",
      "08/20/2025 11:46 AM"
    ],
    "model": "todo.task",
    "method": "create_task",
    "kwargs": {
      "context": {
        "lang": "en_US",
        "tz": "Europe/Brussels",
        "uid": 2,
        "allowed_company_ids": [
          1
        ]
      }
    }
  },
  "id": 532395325
}
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    return resp.body.result; 
  });
});

// READ - get_count_tasks
// oodo uses post for getting data
Cypress.Commands.add('getTaskCount', () => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.task/get_count_task',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "args": [],
        "model": "todo.task",
        "method": "get_count_task",
        "kwargs": {
          "context": {
            "lang": "en_US",
            "tz": "Europe/Brussels",
            "uid": 2,
            "allowed_company_ids": [1]
          }
        }
      },
      "id": 589941861
    }
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    return resp.body.result;  
  });
});
 
// UPDATE
Cypress.Commands.add('updateTask', () => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.task/update_tasks',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: {
  "jsonrpc": "2.0",
  "method": "call",
  "params": {
    "args": [
      "Cypress Task",
      "569",
      "3",
      "08/22/2025 11:46 AM"
    ],
    "model": "todo.task",
    "method": "update_tasks",
    "kwargs": {
      "context": {
        "lang": "en_US",
        "tz": "Europe/Brussels",
        "uid": 2,
        "allowed_company_ids": [
          1
        ]
      }
    }
  },
  "id": 548636287
}
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body.result).to.eq(true);
    return resp.body.result;
  });
});

// DELETE
Cypress.Commands.add('deleteTask', (taskId) => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.task/delete_task',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        args: [
          taskId  
        ],
        model: "todo.task",
        method: "delete_task",
        kwargs: {
          context: {
            lang: "en_US",
            tz: "Europe/Brussels",
            uid: 2,
            allowed_company_ids: [1]
          }
        }
      },
      id: 110527412  
    }
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body.result).to.eq(true);
    return resp.body.result;
  });
});
