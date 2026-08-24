describe('Pengujian Halaman Login - Steam Berkah', () => {
  beforeEach(() => {
    cy.visit('https://fullstack-steam-berkah.vercel.app/login');
  });

  it('Berhasil Login dengan kredensial yang valid', () => {
    cy.get('input[type="email"]').type('dereazco@gmail.com');
    cy.get('input[type="password"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard');
    cy.contains(/selamat datang/i).should('be.visible');
  });

  it('Gagal login jika password salah', () => {
    cy.get('input[type="email"]').type('dereazco@gmail.com');
    cy.get('input[type="password"]').type('salahpassword');
    cy.get('button[type="submit"]').click();

    // Assertion: Catches any standard error/toast response for invalid credentials
    cy.contains('Invalid login credentials').should('be.visible');
  });
});