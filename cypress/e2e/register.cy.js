describe('Pengujian Halaman Register - Steam Berkah', () => {
  beforeEach(() => {
    cy.visit('https://fullstack-steam-berkah.vercel.app/register');
  });

  // 1. FLOW HAPPY PATH
  it('[Happy Path] Berhasil mendaftar akun baru', () => {
    // Generate email unik berbasis timestamp
    const uniqueEmail = `user_${Date.now()}@gmail.com`;

    // Pilih Dropdown Role (jika berupa <select>)
    cy.get('select').eq(0).select('Operator (Tanpa Batasan Kuota)');
    
    // Pilih Dropdown Cabang
    cy.get('select').eq(1).select('Cabang 2 (Cilodong)');

    // Isi Email
    cy.get('input[type="email"]').type(uniqueEmail);

    // Isi Kata Sandi (Elemen Pertama)
    cy.get('input[type="password"]').eq(0).type('12345678');

    // Isi Ulangi Kata Sandi (Elemen Kedua)
    cy.get('input[type="password"]').eq(1).type('12345678');

    // Klik Tombol Daftar
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan berhasil masuk/redirect ke halaman login atau dashboard
    cy.url().should('include', '/login');
    cy.contains('Berhasil').should('be.visible');
  });

  // 2. FLOW NEGATIVE PATH
  it('[Negative] Gagal daftar jika konfirmasi password tidak cocok', () => {
    cy.get('input[type="email"]').type('testuser@gmail.com');
    
    // Password beda antara input 1 dan input 2
    cy.get('input[type="password"]').eq(0).type('12345678');
    cy.get('input[type="password"]').eq(1).type('passwordbeda');

    cy.get('button[type="submit"]').click();

    // Assertion: Pesan error penolakan muncul
    cy.contains('Kata sandi tidak cocok').should('be.visible');
  });
});