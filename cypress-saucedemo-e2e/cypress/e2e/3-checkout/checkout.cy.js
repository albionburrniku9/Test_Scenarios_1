import InventoryPage from '../../pageObjects/InventoryPage';
import CartPage from '../../pageObjects/CartPage';
import CheckoutPage from '../../pageObjects/CheckoutPage';

describe('Checkout Flow', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.standard_user.username, users.standard_user.password);
    });
  });

  it('6. Cart Validation', () => {
    InventoryPage.addToCart('Sauce Labs Backpack');
    InventoryPage.goToCart();
    
    cy.url().should('include', '/cart.html');
    CartPage.getCartItems().should('have.length', 1);
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    cy.contains('.inventory_item_price', '29.99').should('be.visible');
  });

  it('7. Negative Checkout (Form Validation)', () => {
    InventoryPage.addToCart('Sauce Labs Backpack');
    InventoryPage.goToCart();
    CartPage.checkout();
    
    // Do not fill in info
    CheckoutPage.continue();
    CheckoutPage.getErrorMessage()
      .should('be.visible')
      .and('contain.text', 'Error: First Name is required');
  });

  it('8. End-to-End Successful Checkout', () => {
    InventoryPage.addToCart('Sauce Labs Backpack');
    InventoryPage.goToCart();
    CartPage.checkout();
    
    CheckoutPage.fillInfo('Jane', 'Doe', '12345');
    CheckoutPage.continue();
    
    cy.url().should('include', '/checkout-step-two.html');
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    
    CheckoutPage.finish();
    cy.url().should('include', '/checkout-complete.html');
    CheckoutPage.getCompleteHeader().should('contain.text', 'Thank you for your order!');
  });
});
