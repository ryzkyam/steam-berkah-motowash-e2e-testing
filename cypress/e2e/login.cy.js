describe('Pengujian Halaman Login - steam berkah', () => {
  beforeEach(() => {
    cy.visit('https://fullstack-steam-berkah.vercel.app/login');
  });

  it('Berhasil Login dengan kredensial yang valid', () => {
    cy.get('input[type="email"]').type('dereazco@gmail.com');
    cy.get('input[type="password"]').type('12345678');
    
    // Perbaikan: Tambahkan ] pada selector
    cy.get('button[type="submit"]').click(); 

    cy.url().should('include', '/dashboard');
    
    // Perbaikan: Mengubah 'be visble' menjadi 'be.visible'
    cy.contains('selamat datang').should('be.visible'); 
  });

  it('Gagal login jika password salah', () => {
    cy.get('input[type="email"]').type('dereazco@gmai.com');
    
    // Perbaikan: Memperbaiki typo pada password
    cy.get('input[type="password"]').type('salahpassword'); 
    
    // Perbaikan: Tambahkan ] pada selector
    cy.get('button[type="submit"]').click();

    cy.contains('Email atau password salah').should('be.visible');
  });
});