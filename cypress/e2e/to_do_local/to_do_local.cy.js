describe('Login with API using cy.session', () => {
let taskId;

  beforeEach(() => {
    cy.localAPI(); 
    cy.visit('/web');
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

});

