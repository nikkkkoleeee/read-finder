function showPopup(message, type = "success") {
  let popup = document.getElementById("formPopup");

  if (!popup) {
    popup = document.createElement("div");
    popup.id = "formPopup";
    popup.classList.add("form-popup");
    document.body.appendChild(popup);
  }

  popup.textContent = message;
  popup.className = "form-popup"; // reset classes
  popup.classList.add(type, "show");

  setTimeout(() => {
    popup.classList.remove("show");
  }, 3000);
}


document.addEventListener("DOMContentLoaded", () => {

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const userIcon = document.getElementById("userIcon");
  const userDropdown = document.getElementById("userDropdown");
  const modal = document.getElementById("authModal");
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const closeModalBtn = document.getElementById("closeModal");


  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => navMenu.classList.toggle("active"));
  }


  if (userIcon && userDropdown) {
    userIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      userDropdown.style.display = userDropdown.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", () => {
      userDropdown.style.display = "none";
    });
  }


  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.style.display = "none");
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  }


  function updateUserMenu() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!userDropdown) return;

    if (currentUser) {
      userDropdown.innerHTML = `
        <a href="profile.html">Hello, ${currentUser.firstName}</a>
        <a href="#" id="logoutBtn">Log Out</a>
      `;
      document.getElementById("logoutBtn").addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("currentUser");
        showPopup("Logged out successfully", "success");
        removeProfileNavLink();
        updateUserMenu();
      });

      addProfileNavLink();

    } else {
      userDropdown.innerHTML = `
        <a href="#" id="openSignupDynamic">Sign Up</a>
        <a href="#" id="openLoginDynamic">Log In</a>
      `;

      document.getElementById("openSignupDynamic").addEventListener("click", (e) => {
        e.preventDefault();
        openAuthModal("signup");
      });

      document.getElementById("openLoginDynamic").addEventListener("click", (e) => {
        e.preventDefault();
        openAuthModal("login");
      });

      removeProfileNavLink();
    }
  }


  function openAuthModal(formType) {
    if (!modal) return;
    modal.style.display = "flex";
    if (formType === "signup") {
      signupForm?.classList.remove("hidden");
      loginForm?.classList.add("hidden");
    } else {
      loginForm?.classList.remove("hidden");
      signupForm?.classList.add("hidden");
    }
  }


  signupForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.getElementById("fname").value.trim();
    const surname = document.getElementById("lname").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const date = document.getElementById("date").value.trim();
    const time = document.getElementById("time").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (firstName.length < 2) return showPopup("First name must have at least 2 letters.");
    if (surname.length < 2) return showPopup("Surname must have at least 2 letters.");
    if (firstName.toLowerCase() === surname.toLowerCase()) return showPopup("First name and surname cannot be the same.");
    if (!email.includes("@")) return showPopup("Email must contain '@'.");
    if (password.length < 6) return showPopup("Password must be at least 6 characters.");
    if (!date) return showPopup("Please select a date.");
    if (!time) return showPopup("Please select a time.");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some(u => u.email === email)) return showPopup("This email is already registered.");

    const newUser = { firstName, surname, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    showPopup("Registration successful!", "success");
    signupForm.reset();
    modal.style.display = "none";
    updateUserMenu();
  });


  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email) return showPopup("Please enter your Email.");
    if (!password) return showPopup("Please enter your Password.");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return showPopup("Invalid email or password.", "error");

    localStorage.setItem("currentUser", JSON.stringify(user));
    showPopup(`Welcome back, ${user.firstName}!`, "success");
    loginForm.reset();
    modal.style.display = "none";

    updateUserMenu();
  });



  function addProfileNavLink() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!navMenu || !currentUser) return;

    if (!document.getElementById("navProfileLink")) {
      const li = document.createElement("li");
      li.id = "navProfileLink";
      const a = document.createElement("a");
      a.href = "profile.html";
      a.textContent = "My Profile";
      li.appendChild(a);
      navMenu.appendChild(li);
    }
  }

  function removeProfileNavLink() {
    const profileLink = document.getElementById("navProfileLink");
    if (profileLink) profileLink.remove();
  }



  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) {
    const firstNameEl = document.getElementById("profileFirstName");
    const surnameEl = document.getElementById("profileSurname");
    const picInput = document.getElementById("profilePicInput");
    const picBtn = document.getElementById("profilePicBtn");
    const previewImg = document.getElementById("profilePreview");
    const saveBtn = document.getElementById("saveProfileBtn");
    const userRecommendationsEl = document.getElementById("userRecommendations");

    if (firstNameEl) firstNameEl.textContent = currentUser.firstName;
    if (surnameEl) surnameEl.textContent = currentUser.surname;

    if (previewImg && currentUser.profilePic) {
      previewImg.src = currentUser.profilePic;
      previewImg.classList.remove("hidden");
      picBtn.textContent = "Change profile picture";
    }

    if (picBtn && picInput && previewImg) {
      picBtn.addEventListener("click", () => picInput.click());
      picInput.addEventListener("change", () => {
        if (picInput.files && picInput.files[0]) {
          const reader = new FileReader();
          reader.onload = (e) => {
            previewImg.src = e.target.result;
            previewImg.classList.remove("hidden");
            picBtn.textContent = "Change profile picture";
            currentUser.profilePic = e.target.result;
          };
          reader.readAsDataURL(picInput.files[0]);
        }
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const index = users.findIndex(u => u.email === currentUser.email);
        if (index !== -1) {
          users[index] = currentUser;
          localStorage.setItem("users", JSON.stringify(users));
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }
        showPopup("Profile successfully saved!", "success");
      });
    }

    if (userRecommendationsEl) {
      const allRecommendations = JSON.parse(localStorage.getItem("recommendations") || "[]");
      const userRecs = allRecommendations.filter(
        r => r.author === currentUser.firstName + " " + currentUser.surname
      );
      userRecommendationsEl.innerHTML = "";
      if (userRecs.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No recommendations yet.";
        userRecommendationsEl.appendChild(li);
      } else {
        userRecs.forEach(r => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${r.bookName}</strong>: ${r.description}`;
          userRecommendationsEl.appendChild(li);
        });
      }
    }
  }



  const addRecBtn = document.getElementById("addRecommendationBtn");
  if (addRecBtn) {
    addRecBtn.addEventListener("click", () => {
      window.location.href = "recommendations.html";
    });
  }

  updateUserMenu();
});
