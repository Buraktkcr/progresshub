
// HTML içerisindeki giriş formunun ve giriş alanlarının seçilmesi
const loginForm = document.querySelector("#login-form");

const emailInput = document.querySelector("#login-email");
const passwordInput = document.querySelector("#login-password");

const loginMessage = document.querySelector("#login-message");


// Giriş formunun gönderilme olayının dinlenmesi
loginForm.addEventListener("submit", function (event) {

    // Form gönderildiğinde sayfanın yenilenmesinin engellenmesi
    event.preventDefault();

    // Kullanıcı tarafından girilen e-posta ve şifre değerlerinin alınması
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    // E-posta ve şifre alanlarının boş olup olmadığının kontrol edilmesi
    if (email.length === 0 || password.length === 0) {
        showLoginMessage("Lütfen tüm alanları doldurun.", "error");
        return;
    }

    // E-posta adresinin geçerli formatta olup olmadığının kontrol edilmesi
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showLoginMessage("Lütfen geçerli bir e-posta adresi girin.", "error");
        return;
    }

    // Kayıtlı kullanıcı bilgilerinin localStorage üzerinden alınması
    let users = [];

    try {

        users = JSON.parse(localStorage.getItem("users")) || [];

        // Alınan verinin dizi olup olmadığının kontrol edilmesi
        if (!Array.isArray(users)) {
            users = [];
        }

    } catch (error) {

        showLoginMessage("Kullanıcı bilgileri okunamadı.", "error");
        console.error(error);
        return;
    }

    // Girilen e-posta adresine ait kullanıcının bulunması
    const foundUser = users.find(function (user) {
        return user.email.toLowerCase() === email;
    });

    // E-posta adresi kayıtlı değilse hata mesajının gösterilmesi
    if (!foundUser) {
        showLoginMessage("Bu e-posta adresiyle kayıtlı bir kullanıcı bulunamadı.", "error");
        return;
    }

    // Girilen şifrenin kayıtlı kullanıcının şifresiyle karşılaştırılması
    if (foundUser.password !== password) {
        showLoginMessage("Şifre hatalı. Lütfen tekrar deneyin.", "error");
        return;
    }

    // Başarılı giriş yapan kullanıcının bilgilerinin saklanması
    const currentUser = {
        username: foundUser.username,
        email: foundUser.email
    };

    try {

        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        // Başarılı giriş mesajının gösterilmesi
        showLoginMessage("Giriş başarılı! Dashboard sayfasına yönlendiriliyorsunuz.", "success");

        // Kullanıcının Dashboard sayfasına yönlendirilmesi
        setTimeout(function () {
            window.location.href = "index.html";
        }, 1000);

    } catch (error) {

        showLoginMessage("Giriş işlemi sırasında bir hata oluştu.", "error");
        console.error(error);
    }
});


// Kullanıcıya hata veya başarı mesajı gösterilmesi için yardımcı fonksiyon
function showLoginMessage(message, type) {

    loginMessage.textContent = message;

    // Mesaj türüne uygun CSS sınıfının atanması
    loginMessage.className = "form-message " + type;
}
