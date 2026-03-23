class CartPage {
  getCartItems() {
    return cy.get('.cart_item');
  }

  checkout() {
    cy.get('[data-test="checkout"]').click();
  }
}

export default new CartPage();
