// Create a new task
export const createTask = (taskObject) => {
  cy.contains('button', 'Create new task').click();
  cy.get('input[placeholder="Enter task name"]').type(taskObject.title);
  cy.get('mat-select[formcontrolname="list"]').click({ force: true });
  cy.get('mat-option').contains(taskObject.list).click();
  cy.get('mat-select[formcontrolname="priority"]').click({ force: true });
  cy.get('mat-option').contains(taskObject.priority).click();
  cy.get('input[placeholder="Choose date and time"]').type(taskObject.dueDate);
  cy.contains('button', 'Add Task').should('not.be.disabled').click();
};

// Create a new list
export const createList = (listName) => {
  cy.contains('button', 'Create new list').click();
  cy.get('input[placeholder="Enter list name"]').clear().type(listName).blur();
  cy.wait(500);
  cy.contains('button', 'Add List').click();
};
