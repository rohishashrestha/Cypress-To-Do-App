describe('ToDo App Home Page Tests', () => {
  let homePageData;

  before(() => {
    cy.log('--- Home Page Tests Start ---');
    cy.fixture('home_page/to_do_data.json').then((data) => {
      homePageData = data;
    });
  });


//session for login 
  beforeEach(() => {
    cy.loginWithSession();
    // cy.loginWithApiSession();
    cy.visit('/');
  });

  afterEach(() => {
    cy.log('--- Test Case Finished ---');
  });

  after(() => {
    cy.log('--- Home Page Tests End ---');
  });


  it('should display the correct page title', () => {
    cy.title().should('eq', homePageData.pageTitle);
  });
  


  it('should create a new task for today and update the tasks count', () => {
    // Store the current number of tasks as the initial count
    let initialCount;
    cy.get('.data-count').eq(0).invoke('text').then((text) => {
      initialCount = parseInt(text.trim());
    });

    cy.createTask(homePageData.tasks.today);

    // Verify for today's task that it appears in the list
    cy.get('.task-header')
      .contains("Today's Tasks")
      .parent()
      .find('.list-tasks')
      .should('contain', homePageData.tasks.today.title);

    // Verify count increases  
    cy.get('.data-count').eq(0).invoke('text').then((newText) => {
      const newCount = parseInt(newText.trim());
      expect(newCount).to.eq(initialCount + 1);
    });
  });

  it('should create an upcoming task and update the upcoming tasks count', () => {
    let initialCount;
    cy.get('.data-count').eq(1).invoke('text').then((text) => {
      initialCount = parseInt(text.trim());
    });

    cy.createTask(homePageData.tasks.upcoming);

    cy.get('.data-count').eq(1).invoke('text').then((newText) => {
      const newCount = parseInt(newText.trim());
      expect(newCount).to.eq(initialCount + 1);
    });
  });

  it('should create lists and verify their presence one after another', () => {
    homePageData.lists.forEach((list) => {
     cy.createList(list.name);
     cy.wait(1000);
     cy.get('.list-names-container').should('contain', list.name);
    });
  });


});