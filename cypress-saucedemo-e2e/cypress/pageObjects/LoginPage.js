class LoginPage {
  visit() {
    cy.visit('/');
  }

  fillUsername(value) {
    cy.get('[data-test="username"]').type(value);
  }

  fillPassword(value) {
    cy.get('[data-test="password"]').type(value);
  }

  submit() {
    cy.get('[data-test="login-button"]').click();
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

  login(username, password) {
    this.visit();
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }
}

export default new LoginPage();
