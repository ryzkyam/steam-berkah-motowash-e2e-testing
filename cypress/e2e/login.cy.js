describe('Pengujian Halaman Login - steam berkah', () => {
  beforeEach(()=>{
    cy.visit('https://fullstack-steam-berkah.vercel.app/login')
  })

  it('Berhasil Login dengan kredensial yang valid', ()=>{
      cy.get('input[type="email"]').type('dereazco@gmail.com')
      cy.get('input[type="password"]').type('12345678')
      
    cy.get('button[type="submit"').click()

    cy.url().should('include', '/dashboard')
    cy.contains('selamat datang').should('be.visible');
  });

  it('Gagal login jika password salah', () =>{
    cy.get('input[type="email"]').type('dereazco@gmai.com')
      cy.get('input[type="password"]').type('salah[assword')
      
    cy.get('button[type="submit"').click();

    cy.contains('Email atau password salah').should('be.visible');
  })
 


})