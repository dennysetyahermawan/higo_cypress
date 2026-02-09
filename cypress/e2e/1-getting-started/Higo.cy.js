/// <reference types = "cypress" />

describe('HIGO', () => {
  beforeEach(() => {
    cy.visit("https://higo.id/")
  })

  it('TC-H001 => Verifikasi user dapat mengklik navbar Tentang Higo', () => {
    cy.contains("span","Tentang HIGO").click()
    cy.get(".z-30").should("contain", "Tentang HIGO")
    cy.url().should("include", "higo.id/about-us");
  });

  it('TC-H002 => Verifkasi user dapat mengklik navbar Studi Kasus', () => {
    cy.contains("span","Studi Kasus").click()
    cy.get('.animate-delay-100').should("contain", 'Berbagi cerita dari kolaborasi HIGO')
    cy.url().should("include", "https://higo.id/case-study");
  });

  it('TC-H003 => Verifikasi user dapat mengklik navbar Blog', () => {
   cy.contains("span", "Blog")
    .parent("a")                     
    .invoke("removeAttr", "target")  
    .click();                        

  cy.url().should("include", "blog.higo.id");
  });

  it('TC-H004 => Verifikasi user dapat mengklk navbar Digital Reports', () => {
    cy.contains("span", "Digital Reports").click()
    cy.get('.text-4xl').should("contain", "Digital Reports")
    cy.url().should("include", "higo.id/digital-reports");
  });

  it('TC-H005 => Verifikasi user dapat mengklik navbar Hubungi Higo', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.url().should("include", "higo.id/contact-us");
  });
  
  it('TC-H006 => Verifikasi user dapat mengklik dropdown list Layanan Higo', () => {
    cy.contains("span", "Layanan HIGO").click()

    cy.get("ul")
      .should("be.visible")
      .and("have.class", "peer-checked:grid");
    
    cy.contains("WiFi Advertising").should("have.text", "WiFi Advertising");
    cy.contains("HIGOspot").should("have.text", "HIGOspot");
    cy.contains("Integrated Digital Agency").should("have.text", "Integrated Digital Agency");
  });

  it('TC-H007 => Verifikasi user dapat mengklik list WiFi Advertising', () => {
    cy.get(':nth-child(2) > .w-full > :nth-child(1) > .peer-checked\\:hidden > .grid > span').click({force : true});
    cy.url().should("include", "higo.id/wifi-advertising");
  });

  it('TC-H008 => Verifikasi user dapat mengklik list HIGOspot', () => {
    cy.get(':nth-child(2) > .w-full > :nth-child(2) > .peer-checked\\:hidden > .grid > span').click({force : true});
    cy.url().should("include", "higo.id/higospot");
  });

  it('TC-H009 => Verifikasi user dapat mengklik list Integrated Digital Agency', () => {
    cy.get(':nth-child(2) > .w-full > :nth-child(3) > .peer-checked\\:hidden > .grid > span').click({force : true});
    cy.url().should("include", "higo.id/integrated-digital-agency");   
  });

  it('TC-H010 => Verifikasi user dapat menampilkan dropdownlist bahasa', () => {
    cy.get(':nth-child(7) > :nth-child(3) > .grid').click({force : true})

    cy.contains("Bahasa Indonesia").should("have.text", "Bahasa Indonesia");
    cy.contains("English").should("have.text", "English");
    cy.contains("中文").should("have.text", "中文");
  });

  it('TC-H011 => Verifikasi user dapat mengklik bahasa indonesia', () => {
    cy.contains("span", 'Bahasa Indonesia').click({ force: true })
    cy.get(".w-fit").should("contain","Solusi Menyeluruh Pemasaran Digital dengan WiFi & Customer Insight")
  });

  it('TC-H012 => Verifikasi user dapat mengklik english', () => {
    cy.contains("span", 'English').click({ force: true })
    cy.get(".w-fit").should("contain","360 Marketing Digital Solution with WiFi & Customer Insight")
  });

  it('TC-H013 => Verifikasi user dapat mengklik 中文', () => {
    cy.contains("span", '中文').click({ force: true })
    cy.get(".w-fit").should("contain","360° 全方位营销方案：WiFi 数据洞察，助力业务腾飞")    
  });

  it('TC-H014 => Verifikasi user dapat menampilkan label Nama Lengkap', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > label.text-sm').should("contain","Nama Lengkap")
  });

  it('TC-H015 => Verifikasi user dapat menampilkan label Email', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(2) > label.text-sm').should("contain","Email")
  });

  it('TC-H016 => Verifikasi user dapat menampilkan label Nomor Telepon', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(3) > label.text-sm').should("contain","Nomor Telepon")
  });

  it('TC-H017 => Verifikasi user dapat menampilkan label Nama perusahaan/lokasi/event/brand', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(4) > label.text-sm').should("contain","Nama perusahaan/lokasi/event/brand")    
  });

  it('TC-H018 => Verifikasi user dapat menampilkan label Layanan yang ingin ditanyakan', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(5) > label.text-sm').should("contain","Layanan yang ingin ditanyakan")     
  });

  it('TC-H019 => Verifikasi user dapat menampilkan label Pesan', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(6) > label.text-sm').should("contain","Pesan")     
  });

  it('TC-H020 => User dapat menginput Nama Lengkap dengan huruf', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('Jhon');
  });

  it('TC-H021 => User dapat menginput Nama Lengkap dengan numeric', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('123345');
  });

  it('TC-H022 => User dapat menginput Nama Lengkap dengan symbol', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('!@#$%^&*()');
  });

  it('TC-H023 => User dapat menginput Email dengan format yang valid', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="email"]').type('tes@gmail.com');
  });

  it('TC-H024 => User dapat menginput Email tanpa @', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="email"]').type("tesgmail.com");
    cy.get(':nth-child(2) > .text-xs').should("have.text","Email tidak valid")
  });

  it('TC-H025 => User dapat menginput Email tanpa titik', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="email"]').type("tesgmail.com");
    cy.get(':nth-child(2) > .text-xs').should("have.text","Email tidak valid")
  });

  it('TC-H026 => User dapat menginput Nomor Telepon dengan format 62 dan 11 digit', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("62123456789");
  });

  it('TC-H027 => User dapat menginput Nomor Telepon tidak dengan format 62 dan 11 digit', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("08123456789");
    cy.get(':nth-child(3) > .text-xs').should("have.text","Nomor telepon tidak valid")
  });

  it('TC-H028 => User dapat menginput Nomor Telepon dengan format 62 dan lebih dari 15 digit', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("62123456789123456");
    cy.get(':nth-child(3) > .text-xs').should("have.text","Nomor telepon maksimal 15 karakter")   
  });

  it('TC-H029 => User dapat menginput Nomor Telepon dengan format 62 dan 14 digit', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("62123456789012");
    cy.get(':nth-child(3) > .text-xs').should("have.text","Nomor telepon tidak valid")   
  });

  it('TC-H030 => User dapat menginput Nomor Telepon dengan kombinasi simbol -', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("-6237348734734");
  });

  it('TC-H031 => User dapat menginput Nomor Telepon dengan kombinasi simbol (..)', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('input[type="tel"]').type("(..)62344423583");
  });

  it('TC-H032 => User dapat menyimpan data dengan empty data pada halaman Hubungi Higo', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get('button[type="submit"]').click();
    
    cy.get(':nth-child(1) > .text-xs').should("contain", "Isi nama kamu")
    cy.get(':nth-child(2) > .text-xs').should("contain", "Isi email kamu")
    cy.get(':nth-child(3) > .text-xs').should("contain", "Isi dengan nomor telpon kamu")
    cy.get(':nth-child(4) > .text-xs').should("contain", "Isi nama usaha kamu")
    cy.get(':nth-child(6) > .text-xs').should("contain", "Isi dengan pesan kamu")
  });

  it('TC-H033 => User dapat menyimpan data dengan data yang valid', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('Jhon Doe');
    cy.get('input[type="email"]').type('tes@gmail.com');
    cy.get('input[type="tel"]').type("62123456789");
    cy.get('textarea[name="message"]').type("tes 123123");
    cy.get('button[type="submit"]').click();
    cy.get('.border-green-200').should("contain","Pesan Anda berhasil terkirim.")
  });

  it('TC-H034 => User dapat menyimpdan data dengan Nomor Telepon yang memilki kombinasi simbol', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('Jhon Doe');
    cy.get('input[type="email"]').type('tes@gmail.com');
    cy.get('input[type="tel"]').type("(..)62344423583");
    cy.get('textarea[name="message"]').type("tes 123123");
    cy.get('button[type="submit"]').click();
    cy.get('.border-green-200').should("contain","Pesan Anda berhasil terkirim.") 
  });

  it('TC-H035 => User dapat menyimpan data dengan Nama Lengkap berupa numeric', () => {
    cy.contains("span", "Hubungi HIGO").click()
    cy.get(':nth-child(1) > .rounded').type('12343345');
    cy.get('input[type="email"]').type('tes@gmail.com');
    cy.get('input[type="tel"]').type("(..)62344423583");
    cy.get('textarea[name="message"]').type("tes 123123");
    cy.get('button[type="submit"]').click();
    cy.get('.border-green-200').should("contain","Pesan Anda berhasil terkirim.")     
  });
})