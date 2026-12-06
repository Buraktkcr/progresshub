
// HTML içerisindeki kayıt formunun ve giriş alanlarının seçilmesi
const signupForm = document.querySelector("#signup-form");

const usernameInput = document.querySelector("#signup-username");
const emailInput = document.querySelector("#signup-email");
const passwordInput = document.querySelector("#signup-password");
const confirmPasswordInput = document.querySelector("#confirm-password");

const signupMessage = document.querySelector("#signup-message");


// Kayıt formunun gönderilme olayının dinlenmesi
signupForm.addEventListener("submit", function (event) {

    // Form gönderildiğinde sayfanın yenilenmesinin engellenmesi
    event.preventDefault();

    // Kullanıcı tarafından girilen değerlerin alınması ve metinlerin düzenlenmesi
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;


    // Kullanıcı adı, e-posta ve şifre için RegExp desenlerinin oluşturulması
    const usernamePattern = /^[a-zA-Z0-9ğüşöçıİĞÜŞÖÇ ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;


    // Kullanıcı adının en az 2 karakterden oluşmasının ve uygun karakterler içermesinin kontrol edilmesi
    if (username.length < 2 || !usernamePattern.test(username)) {
        showMessage("Lütfen geçerli bir kullanıcı adı girin.", "error");
        return;
    }


    // E-posta adresinin belirlenen formata uygunluğunun kontrol edilmesi
    if (!emailPattern.test(email)) {
        showMessage("Lütfen geçerli bir e-posta adresi girin.", "error");
        return;
    }


    // Şifrenin en az 8 karakter, bir büyük harf, bir küçük harf ve bir rakam içermesinin kontrol edilmesi
    if (!passwordPattern.test(password)) {
        showMessage(
            "Şifre en az 8 karakter, bir büyük harf, bir küçük harf ve bir rakam içermelidir.",
            "error"
        );
        return;
    }


    // Şifre ve şifre tekrarı alanlarının karşılaştırılması
    if (password !== confirmPassword) {
        showMessage("Şifreler birbiriyle eşleşmiyor.", "error");
        return;
    }


    // Daha önce kayıt olan kullanıcı bilgilerinin localStorage üzerinden alınması
    let users = [];

    try {
        users = JSON.parse(localStorage.getItem("users")) || [];

        // Alınan kullanıcı verisinin bir dizi olup olmadığının kontrol edilmesi
        if (!Array.isArray(users)) {
            users = [];
        }

    } catch (error) {

        // Kullanıcı bilgileri okunamadığında hata mesajının gösterilmesi
        showMessage("Kullanıcı bilgileri yüklenemedi.", "error");
        console.error(error);
        return;
    }


    // Girilen e-posta adresinin daha önce kayıt edilip edilmediğinin kontrol edilmesi
    const emailExists = users.some(function (user) {
        return user.email.toLowerCase() === email;
    });

    if (emailExists) {
        showMessage("Bu e-posta adresi zaten kayıtlı.", "error");
        return;
    }


    // Yeni kullanıcı bilgilerinin bir nesne içerisinde oluşturulması
    const newUser = {
        username: username,
        email: email,
        password: password
    };


    // Yeni kullanıcı bilgilerinin mevcut kullanıcı listesine eklenmesi ve localStorage'a kaydedilmesi
    try {

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // Başarılı kayıt işleminin ardından bilgilendirme mesajının gösterilmesi
        showMessage("Hesabınız başarıyla oluşturuldu!", "success");

        // Kayıt işleminin tamamlanmasının ardından form alanlarının temizlenmesi
        signupForm.reset();

    } catch (error) {

        // Kayıt işlemi sırasında hata oluşması durumunda hata mesajının gösterilmesi
        showMessage("Kayıt işlemi başarısız oldu. Lütfen tekrar deneyin.", "error");
        console.error(error);
    }
});


// Kullanıcıya hata veya başarı mesajı gösterilmesi için yardımcı fonksiyonun oluşturulması
function showMessage(message, type) {

    // Mesaj içeriğinin güncellenmesi
    signupMessage.textContent = message;

    // Mesaj türüne uygun CSS sınıfının atanması
    signupMessage.className = "form-message " + type;
}
