describe('Pengujian Halaman Transaksi Admin - Steam Berkah', () => {
  beforeEach(() => {
    cy.visit('https://fullstack-steam-berkah.vercel.app/login');
  });

  // FLOW HAPPY PATH LOGIN ADMIN
  it('Berhasil Login dengan kredensial yang valid', () => {
    cy.get('input[type="email"]').type('fadeladmin@gmail.com');
    cy.get('input[type="password"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard');
    cy.contains('selamat datang', { matchCase: false }).should('be.visible');
  });

  // FLOW NEGATIF PATH LOGIN ADMIN CABANG
  it('Gagal login jika password salah', () => {
    cy.get('input[type="email"]').type('fadeladmin@gmail.com');
    cy.get('input[type="password"]').type('salahpassword');
    cy.get('button[type="submit"]').click();

    cy.contains('Invalid login credentials').should('be.visible');
  });

  // FLOW POS TRANSACTION
  it('Berhasil melakukan entri transaksi baru di POS', () => {
    // 1. Login & Masuk Halaman POS
    cy.get('input[type="email"]').type('fadeladmin@gmail.com');
    cy.get('input[type="password"]').type('12345678');
    cy.get('button[type="submit"]').click();
    cy.contains('Input Transaksi').click();

    // 2. Pilih Kategori Kendaraan
    cy.contains('Kategori Kendaraan')
      .parent()
      .find('select')
      .select('MEDIUM');

    // 3. Pilih Paket Layanan
    cy.contains('Paket Layanan')
      .parent()
      .find('select')
      .select(1);

    // 4. Pilih Operator Bertugas
    cy.contains('Operator Bertugas')
      .parent()
      .find('select')
      .select('RIFKI');

    // 5. Simpan Transaksi & Konfirmasi Modal (FIXED)
    cy.contains(/simpan.*transaksi/i).click();
    cy.contains(/OK,?\s*LANJUTKAN/i).click(); // Updated to handle the comma

    // 6. Assertion
    cy.contains('RIFKI').should('be.visible');
  });
});