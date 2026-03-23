import InventoryPage from '../../pageObjects/InventoryPage';

describe('Inventory & Sorting', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.standard_user.username, users.standard_user.password);
    });
  });

  it('3. Verify Product Sorting (Price low to high)', () => {
    InventoryPage.getSortDropdown().select('lohi'); // low to high
    
    InventoryPage.getItemPrices()
      .first()
      .should('contain.text', '7.99');
  });

  it('4. Add Items to Cart and verify badge', () => {
    InventoryPage.addToCart('Sauce Labs Backpack');
    InventoryPage.addToCart('Sauce Labs Bike Light');
    
    InventoryPage.getCartBadge()
      .should('be.visible')
      .and('have.text', '2');
  });

  it('5. Remove Items from Cart and verify badge disappears', () => {
    InventoryPage.addToCart('Sauce Labs Backpack');
    InventoryPage.getCartBadge().should('have.text', '1');
    
    InventoryPage.removeFromCart('Sauce Labs Backpack');
    InventoryPage.getCartBadge().should('not.exist');
  });
});
