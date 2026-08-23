describe('Pengujian Halaman Transaksi Admin - Steam Berkah',()=>{
    beforeEach(()=>{
            cy.visit('https://fullstack-steam-berkah.vercel.app/login');
    });

    // FLOW HAPPY PATH LOGIN ADMIN 

    // admin cabang login terlebih dahulu 

     it('Berhasil Login dengan kredensial yang valid', () => {
    cy.get('input[type="email"]').type('fadeladmin@gmail.com');
    cy.get('input[type="password"]').type('12345678');
    
    // Perbaikan: Tambahkan ] pada selector
    cy.get('button[type="submit"]').click(); 

    cy.url().should('include', '/dashboard');
    
    // Perbaikan: Mengubah 'be visble' menjadi 'be.visible'
    cy.contains('selamat datang').should('be.visible'); 
  });


  // FLOW NEGATIF PATH LOGIN ADMIN CABANG
  
 it('Gag    al login jika password salah', () => {
    cy.get('input[type="email"]').type('fadeladmin@gmai.com');
    
    // Perbaikan: Memperbaiki typo pada password
    cy.get('input[type="password"]').type('salahpassword'); 
    
    // Perbaikan: Tambahkan ] pada selector
    cy.get('button[type="submit"]').click();

    cy.contains('Email atau password salah').should('be.visible');
  });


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

  // 5. Langsung Klik Tombol SIMPAN TRANSAKSI
// Mengklik elemen apapun yang berisi teks "SIMPAN TRANSAKSI"
cy.contains(/simpan.*transaksi/i).click();
cy.contains(/OK .*LANJUTKAN/i).click();

  // 6. Assertion (Pemeriksaan)
  // Memastikan data operator RIFKI muncul di tabel RIWAYAT TRANSAKSI CABANG
  cy.contains('RIFKI').should('be.visible');
});


});