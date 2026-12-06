
// HTML içerisindeki kullanıcı adı ve çıkış butonunun seçilmesi
const headerUsername = document.querySelector("#header-username");
const logoutButton = document.querySelector("#logout-button");

// Kullanıcı oturumunun kontrol edilmesi
function checkUserSession() {

    // Aktif kullanıcı bilgilerinin localStorage üzerinden alınması
    const currentUser = localStorage.getItem("currentUser");

    // Oturum bulunmadığında Login sayfasına yönlendirme yapılması
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    try {

        // Kullanıcı bilgilerinin JavaScript nesnesine dönüştürülmesi
        const user = JSON.parse(currentUser);

        // Kullanıcı bilgilerinin geçerliliğinin kontrol edilmesi
        if (!user || !user.username || !user.email) {
            throw new Error("Geçersiz kullanıcı bilgisi.");
        }

        // Header içerisindeki kullanıcı adının güncellenmesi
        if (headerUsername) {
            headerUsername.textContent = user.username;
        }

    } catch (error) {

        // Geçersiz kullanıcı oturumunun silinmesi
        localStorage.removeItem("currentUser");

        // Login sayfasına yönlendirme yapılması
        window.location.href = "login.html";
    }
}

// Logout butonunun tıklanma olayının dinlenmesi
if (logoutButton) {
    logoutButton.addEventListener("click", function () {

        // Aktif kullanıcı oturumunun localStorage üzerinden silinmesi
        localStorage.removeItem("currentUser");

        // Login sayfasına yönlendirme yapılması
        window.location.href = "login.html";
    });
}

// Kullanıcı oturum kontrolünün başlatılması
checkUserSession();
