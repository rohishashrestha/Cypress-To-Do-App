describe('Login with API using cy.session', () => {
let taskId;

  beforeEach(() => {
    cy.localAPI(); 
    cy.visit('/web');
  });

  after(() => {
    if (createTask.length > 0) {
      createTask.forEach((id) => {
        cy.deleteTask(id);
      });
      createTask = [];
    }
  });

  it('should land on the dashboard after successful login', () => {
    cy.get('.o_main_navbar').should('be.visible');
  });
  
  it('should navigate to Analytics from the dropdown and verify the page', () => {
    cy.get('.o_menu_brand').contains('Discuss');
    cy.get('.dropdown').click();
    cy.get('.dropdown-menu > a')  
      .contains('Todo')       
      .click();
    cy.contains('TODO APP').should('be.visible');
  });

  it('should create a new task', () => {
    cy.createTask().then((id) => {
      taskId = id;
      expect(taskId).to.exist;
    });
  });

  it('should fetch task counts successfully', () => {
    cy.getTaskCount().then((counts) => {
      cy.log('Task counts:', counts);
      expect(counts).to.have.property('today_task_count');
      expect(counts).to.have.property('upcoming_task_count');
      expect(counts).to.have.property('overdue_task_count');
    });
  });

  it('should update a task', () => {
  cy.updateTask().then((result) => {
    expect(result).to.be.true;
   });
  });

  it('should delete a task', () => {
  const taskIdToDelete = 679; 
  cy.deleteTask(taskIdToDelete).then((result) => {
    expect(result).to.be.true; 
   });
  });

});

