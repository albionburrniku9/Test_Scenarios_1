import LoginPage from '../../pageObjects/LoginPage';

describe('Authentication', () => {
  beforeEach(() => {
    cy.fixture('users').as('userData');
  });

  it('1. Positive Login: standard_user can log in successfully', function () {
    const { username, password } = this.userData.standard_user;
    LoginPage.login(username, password);
    cy.url().should('include', '/inventory.html');
  });

  it('2. Negative Login: locked_out_user cannot log in', function () {
    const { username, password } = this.userData.locked_out_user;
    LoginPage.login(username, password);
    LoginPage.getErrorMessage()
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');
  });
});
