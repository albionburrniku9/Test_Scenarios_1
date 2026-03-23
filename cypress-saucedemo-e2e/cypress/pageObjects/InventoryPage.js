class InventoryPage {
  getInventoryItems() {
    return cy.get('.inventory_item');
  }

  getSortDropdown() {
    return cy.get('[data-test="product-sort-container"]');
  }

  getItemPrices() {
    return cy.get('.inventory_item_price');
  }

  addToCart(itemName) {
    cy.contains('.inventory_item', itemName).find('button').click();
  }

  removeFromCart(itemName) {
    cy.contains('.inventory_item', itemName).find('button').click();
  }

  getCartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  goToCart() {
    cy.get('.shopping_cart_link').click();
  }
}

export default new InventoryPage();
