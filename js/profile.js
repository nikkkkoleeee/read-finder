let currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) {
  window.location.href = "index.html";
}


const firstNameEl = document.getElementById("profileFirstName");
const surnameEl = document.getElementById("profileSurname");
const picInput = document.getElementById("profilePicInput");
const picBtn = document.getElementById("profilePicBtn");
const previewImg = document.getElementById("profilePreview");
const userRecommendationsEl = document.getElementById("userRecommendations");


firstNameEl.textContent = currentUser.firstName;
surnameEl.textContent = currentUser.surname;



if (currentUser.profilePic) {
  previewImg.src = currentUser.profilePic;
  previewImg.classList.remove("hidden");
  picBtn.textContent = "Change profile picture";
}


picBtn.addEventListener("click", () => picInput.click());

picInput.addEventListener("change", () => {
  const file = picInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const imageData = reader.result;

    previewImg.src = imageData;
    previewImg.classList.remove("hidden");
    picBtn.textContent = "Change profile picture";

    currentUser.profilePic = imageData;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const index = users.findIndex(u => u.email === currentUser.email);

    if (index !== -1) {
      users[index].profilePic = imageData;
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      showPopup("Profile picture updated!", "success");
    }
  };

  reader.readAsDataURL(file);
});


const allRecommendations = JSON.parse(localStorage.getItem("recommendations") || "[]");
const userRecs = allRecommendations.filter(
  r => r.author === `${currentUser.firstName} ${currentUser.surname}`
);

userRecommendationsEl.innerHTML = "";

if (userRecs.length === 0) {
  userRecommendationsEl.innerHTML = "<li>No recommendations yet.</li>";
} else {
  userRecs.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${r.bookName}</strong>: ${r.description}`;
    userRecommendationsEl.appendChild(li);
  });
}


document.getElementById("addRecommendationBtn").addEventListener("click", () => {
  window.location.href = "recommendations.html";
});



function showPopup(message, type = "success") {
  let popup = document.getElementById("formPopup");

  if (!popup) {
    popup = document.createElement("div");
    popup.id = "formPopup";
    popup.className = "form-popup";
    document.body.appendChild(popup);
  }

  popup.textContent = message;
  popup.className = `form-popup ${type} show`;

  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000);
}
