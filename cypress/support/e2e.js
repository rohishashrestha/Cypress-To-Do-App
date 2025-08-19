// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Handle app-side JS errors globally
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('bai is not defined') ||
    err.message.includes("DOM doesn't contain '.o_unsubscribe_form'") ||
    err.message.includes('[object Object]')
  ) {
    return false; // prevent Cypress from failing
  }
});

Cypress.on('uncaught:exception', (err, runnable) => {
  if (err.message.includes('An unknown error has occurred')) {
    // returning false prevents Cypress from failing the test
    return false;
  }
});
