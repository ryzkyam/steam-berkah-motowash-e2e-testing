describe('Pengujian Halaman Register - Steam Berkah', () => {
  beforeEach(() => {
    cy.visit('https://fullstack-steam-berkah.vercel.app/register');
  });

  it('[Happy Path] Berhasil mendaftar akun baru', () => {
    const uniqueEmail = `user_${Date.now()}@gmail.com`;

    cy.get('select').eq(0).select('Operator (Tanpa Batasan Kuota)');
    cy.get('select').eq(1).select('Cabang 1 (Cilodong)');

    cy.get('input[type="email"]').type(uniqueEmail);
    cy.get('input[type="password"]').eq(0).type('12345678');
    cy.get('input[type="password"]').eq(1).type('12345678');

    cy.get('button[type="submit"]').click();

    // Assertion: Flexible text matching for success state
    cy.url().should('include', '/login');
    cy.contains(/berhasil|success/i).should('be.visible');
  });

  it('[Negative] Gagal daftar jika konfirmasi password tidak cocok', () => {
    cy.get('input[type="email"]').type('testuser@gmail.com');
    cy.get('input[type="password"]').eq(0).type('12345678');
    cy.get('input[type="password"]').eq(1).type('passwordbeda');

    cy.get('button[type="submit"]').click();

    // Assertion: Case-insensitive check for mismatch error
    cy.contains(/tidak cocok|match/i).should('be.visible');
  });
});