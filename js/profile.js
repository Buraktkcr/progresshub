
// HTML içerisindeki profil formunun ve giriş alanlarının seçilmesi
const profileForm = document.querySelector("#profile-form");

const usernameInput = document.querySelector("#username");
const bioInput = document.querySelector("#user-bio");
const interestsInput = document.querySelector("#user-interests");

const profileName = document.querySelector("#profile-name");
const profileBio = document.querySelector("#profile-bio");
const interestList = document.querySelector(".interest-list");

const profileFocusTime = document.querySelector("#profile-focus-time");
const profileCompletedGoals = document.querySelector("#profile-completed-goals");
const profileSessions = document.querySelector("#profile-sessions");


// Varsayılan profil bilgilerinin tanımlanması
const defaultProfile = {
    username: "Burak",
    bio: "Learning, growing and improving every day.",
    interests: ["Programming", "English", "Reading", "Music", "Fitness"]
};


// Profil bilgilerinin localStorage üzerinden yüklenmesi
function loadProfile() {

    let profile = { ...defaultProfile };

    try {

        // Daha önce kaydedilen profil bilgilerinin alınması
        const savedProfile = localStorage.getItem("profileData");

        if (savedProfile) {
            profile = {
                ...defaultProfile,
                ...JSON.parse(savedProfile)
            };
        }

        // Giriş yapan kullanıcı bilgilerinin alınması
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        // Henüz profil kaydı bulunmuyorsa giriş yapan kullanıcının adının kullanılması
        if (currentUser && !savedProfile) {
            profile.username = currentUser.username;
        }

    } catch (error) {

        // Profil bilgileri yüklenemediğinde hata mesajının konsola yazdırılması
        console.error("Profil bilgileri yüklenemedi:", error);
    }

    // Profil bilgilerinin form alanlarına ve sayfadaki ilgili bölümlere aktarılması
    usernameInput.value = profile.username;
    bioInput.value = profile.bio;
    interestsInput.value = profile.interests.join(", ");

    profileName.textContent = profile.username;
    profileBio.textContent = profile.bio;

    // İlgi alanlarının sayfada gösterilmesi
    updateInterests(profile.interests);
}


// İlgi alanı etiketlerinin dinamik olarak oluşturulması
function updateInterests(interests) {

    // Önceki ilgi alanlarının temizlenmesi
    interestList.innerHTML = "";

    interests.forEach(function (interest) {

        // Yeni ilgi alanı elementi oluşturulması
        const interestTag = document.createElement("span");

        interestTag.classList.add("interest-tag");
        interestTag.textContent = interest;

        // Oluşturulan ilgi alanının listeye eklenmesi
        interestList.appendChild(interestTag);
    });
}


// Profil formunun gönderilme olayının dinlenmesi
profileForm.addEventListener("submit", function (event) {

    // Form gönderildiğinde sayfanın yenilenmesinin engellenmesi
    event.preventDefault();

    // Kullanıcı tarafından girilen metinlerin alınması ve boşlukların temizlenmesi
    const username = usernameInput.value.trim();
    const bio = bioInput.value.trim();

    // İlgi alanlarının virgüllere göre ayrılması ve düzenlenmesi
    const interests = interestsInput.value
        .split(",")
        .map(function (interest) {
            return interest.trim();
        })
        .filter(function (interest) {
            return interest !== "";
        });

    // Kullanıcı adı için RegExp deseninin oluşturulması
    const usernamePattern = /^[a-zA-Z0-9ğüşöçıİĞÜŞÖÇ ]+$/;


    // Kullanıcı adının en az 2 karakter olmasının ve uygun karakterler içermesinin kontrol edilmesi
    if (username.length < 2 || !usernamePattern.test(username)) {
        alert("Please enter a valid username.");
        return;
    }

    // Hakkında bölümündeki metnin uzunluğunun kontrol edilmesi
    if (bio.length > 200) {
        alert("Your bio cannot exceed 200 characters.");
        return;
    }

    // En az bir ilgi alanı girilip girilmediğinin kontrol edilmesi
    if (interests.length === 0) {
        alert("Please enter at least one interest.");
        return;
    }


    // Güncellenen profil bilgilerinin bir nesne içerisinde toplanması
    const updatedProfile = {
        username: username,
        bio: bio,
        interests: interests
    };

    try {

        // Güncellenen profil bilgilerinin localStorage üzerine kaydedilmesi
        localStorage.setItem("profileData", JSON.stringify(updatedProfile));

        // Giriş yapan kullanıcının bilgilerinin güncellenmesi
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (currentUser) {
            currentUser.username = username;

            localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }

        // Profil bilgilerinin sayfa üzerinde güncellenmesi
        profileName.textContent = username;
        profileBio.textContent = bio;

        // İlgi alanlarının yeniden oluşturulması
        updateInterests(interests);

        // Başarılı işlem mesajının gösterilmesi
        alert("Profile updated successfully!");

    } catch (error) {

        // Kayıt sırasında hata oluşması durumunda hata mesajının gösterilmesi
        console.error("Profil bilgileri kaydedilemedi:", error);
        alert("Something went wrong while saving your profile.");
    }
});


// Profil istatistiklerinin güncellenmesi
function updateProfileStatistics() {

    // Örnek istatistik değerlerinin tanımlanması
    const focusMinutes = 630;
    const completedGoals = 3;
    const completedSessions = 18;

    // Toplam odaklanma süresinin saat ve dakika cinsine dönüştürülmesi
    const hours = Math.floor(focusMinutes / 60);
    const minutes = focusMinutes % 60;

    // Hesaplanan istatistiklerin HTML içerisine aktarılması
    profileFocusTime.textContent = `${hours} Hours ${minutes} Min`;
    profileCompletedGoals.textContent = completedGoals;
    profileSessions.textContent = completedSessions;
}


// Profil sayfasının başlangıç işlemlerinin gerçekleştirilmesi
loadProfile();
updateProfileStatistics();
