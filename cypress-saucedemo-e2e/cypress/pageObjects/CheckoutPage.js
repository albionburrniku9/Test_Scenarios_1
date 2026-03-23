class CheckoutPage {
  fillInfo(firstName, lastName, zipCode) {
    if (firstName) cy.get('[data-test="firstName"]').type(firstName);
    if (lastName) cy.get('[data-test="lastName"]').type(lastName);
    if (zipCode) cy.get('[data-test="postalCode"]').type(zipCode);
  }

  continue() {
    cy.get('[data-test="continue"]').click();
  }

  finish() {
    cy.get('[data-test="finish"]').click();
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

  getCompleteHeader() {
    return cy.get('.complete-header');
  }
}

export default new CheckoutPage();
