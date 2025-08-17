# Cypress Practice & Assignment Project

## Overview
This repository contains Cypress tests created for the To Do App Automation Testing  assignments.  

## Installation
1. Clone the repository
   ```bash
   git clone https://git.bajratechnologies.com/j-25-06/j-25-06-qa/rohisha-shrestha/cypress-to_do_assignment.git
   ```
2. Navigate into the project folder
   ```bash
   cd Cypress
   ```
3. Install dependencies
   ```bash
   npm install cypress --save-dev
   ```

## Running Tests
Open Cypress Test Runner:
```bash
npx cypress open
```

Run tests in headless mode:
```bash
npx cypress run
```

## Folder Structure
```bash
cypress/
  e2e/         # Test files for different scenarios
  fixtures/    # Test data
  pages/       # Page object models 
  support/     # Custom commands and configuration
.gitignore     # Files/folders to ignore in Git
cypress.config.js
```

## Author
**Rohisha Shrestha**  
Email: rohisha.shrestha@bajratechnologies.com


