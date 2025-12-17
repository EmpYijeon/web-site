document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Formun otomatik gönderimini engelle

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Boş alan kontrolü
    if (!name || !email || !message) {
        alert('Lütfen tüm alanları doldurun.');
        return;
    }

    // E-posta formatı kontrolü
    if (!validateEmail(email)) {
        alert('Geçerli bir e-posta adresi giriniz.');
        return;
    }

    // Başarılı gönderim mesajı
    alert('Mesajınız başarıyla gönderildi.');
    this.reset(); // Formu sıfırla
});

// E-posta doğrulama fonksiyonu
function validateEmail (email) {
    const re = /^\S+@\S+\.\S+$/; // Basit bir regex
    return re.test(email);
}
