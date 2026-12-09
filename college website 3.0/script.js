/* ============================================================
   GCET Jammu Website - Unified JavaScript (script.js)
   Covers both Lab Assignments:
   1. Theme Toggle (localStorage) & Mobile Navigation
   2. Homepage Live Date/Time & Show/Hide College Info
   3. Faculty Card Hover Interaction & Photo Gallery Lightbox
   4. Student Registration System (localStorage, strength, duplicate check, live validation, char counter)
   5. Advanced Login System (Roll/Email, Show/Hide Password, Remember Me, Attempt Counter, sessionStorage)
   6. Forgot Password Feature
   7. Student Portal (Session Guard, Edit Profile, Change Password, Marks Calculator, Logout)
   8. Admission Form Validation & Back to Top Button
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
    ensureSeedStudents();
    initThemeToggle();
    initMobileMenu();
    initBackToTop();
    initPasswordToggles();
    initHomeFeatures();
    initFacultyInteractions();
    initGalleryLightbox();
    initRegistrationSystem();
    initLoginSystem();
    initForgotPassword();
    initStudentPortal();
    initMarksCalculator();
    initAdmissionForm();
});

/* ------------------------------------------------------------
   Default Demo Student Records in localStorage
   ------------------------------------------------------------ */
const DEFAULT_STUDENTS = [
    {
        roll: "2512011",
        email: "paryansh@gcetj.ac.in",
        phone: "9876543210",
        password: "12345",
        name: "Paryansh Sumbria",
        course: "B.Tech",
        branch: "Computer Science and Engineering (CSE)",
        semester: "Third Semester",
        gender: "Male",
        batch: "2025–2029",
        session: "2026–2027",
        percentage: "73.44%",
        totalMarks: "661 / 900",
        status: "Pass",
        credits: "20 / 20",
        coursesCompleted: "9 / 9"
    },
    {
        roll: "CS101",
        email: "aarav@gcetj.ac.in",
        phone: "9876501234",
        password: "12345",
        name: "Aarav Sharma",
        course: "B.Tech",
        branch: "Computer Science and Engineering (CSE)",
        semester: "Third Semester",
        gender: "Male",
        batch: "2025–2029",
        session: "2026–2027",
        percentage: "81.20%",
        totalMarks: "731 / 900",
        status: "Pass",
        credits: "20 / 20",
        coursesCompleted: "9 / 9"
    },
    {
        roll: "IT103",
        email: "kabir@gcetj.ac.in",
        phone: "9876598765",
        password: "34567",
        name: "Kabir Singh",
        course: "B.Tech",
        branch: "Information Technology (IT)",
        semester: "Third Semester",
        gender: "Male",
        batch: "2025–2029",
        session: "2026–2027",
        percentage: "78.55%",
        totalMarks: "707 / 900",
        status: "Pass",
        credits: "20 / 20",
        coursesCompleted: "9 / 9"
    }
];

function getStoredStudents() {
    const raw = localStorage.getItem("gcetStudents");
    if (!raw) return [...DEFAULT_STUDENTS];
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_STUDENTS];
    } catch (e) {
        return [...DEFAULT_STUDENTS];
    }
}

function saveStoredStudents(list) {
    localStorage.setItem("gcetStudents", JSON.stringify(list));
}

function ensureSeedStudents() {
    if (!localStorage.getItem("gcetStudents")) {
        saveStoredStudents(DEFAULT_STUDENTS);
    }
}

/* ------------------------------------------------------------
   1. Light / Dark Mode Toggle (localStorage)
   ------------------------------------------------------------ */
function initThemeToggle() {
    const themeBtn = document.getElementById("themeButton");
    const savedTheme = localStorage.getItem("gcetTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    const updateThemeLabel = () => {
        if (!themeBtn) return;
        const isDark = document.body.classList.contains("dark-mode");
        themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    };

    updateThemeLabel();

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("gcetTheme", isDark ? "dark" : "light");
            updateThemeLabel();
        });
    }
}

/* ------------------------------------------------------------
   2. Mobile Navigation Menu Toggle
   ------------------------------------------------------------ */
function initMobileMenu() {
    const menuBtn = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav") || document.querySelector("nav");

    if (menuBtn && mainNav) {
        menuBtn.addEventListener("click", function () {
            mainNav.classList.toggle("open");
            const isOpen = mainNav.classList.contains("open");
            menuBtn.textContent = isOpen ? "✕ Close Menu" : "☰ Menu";
        });
    }
}

/* ------------------------------------------------------------
   3. Back to Top Button
   ------------------------------------------------------------ */
function initBackToTop() {
    let backToTopBtn = document.getElementById("backToTopBtn");
    if (!backToTopBtn) {
        backToTopBtn = document.createElement("button");
        backToTopBtn.id = "backToTopBtn";
        backToTopBtn.type = "button";
        backToTopBtn.textContent = "↑ Top";
        document.body.appendChild(backToTopBtn);
    }

    window.addEventListener("scroll", function () {
        backToTopBtn.style.display = window.scrollY > 250 ? "block" : "none";
    });

    backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ------------------------------------------------------------
   4. Show / Hide Password Toggles (Reusable)
   ------------------------------------------------------------ */
function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll(".toggle-pass-btn");
    toggleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const targetId = btn.getAttribute("data-target");
            const input = document.getElementById(targetId);
            if (!input) return;
            if (input.type === "password") {
                input.type = "text";
                btn.textContent = "Hide";
            } else {
                input.type = "password";
                btn.textContent = "Show";
            }
        });
    });
}

/* ------------------------------------------------------------
   5. Homepage Features: Live Date/Time & Show/Hide Info
   ------------------------------------------------------------ */
function initHomeFeatures() {
    const dateTimeEl = document.getElementById("liveDateTime");
    if (dateTimeEl) {
        const updateClock = () => {
            dateTimeEl.textContent = "Current Date & Time: " + new Date().toLocaleString();
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    const toggleInfoBtn = document.getElementById("toggleInfoBtn");
    const extraInfoBox = document.getElementById("extraCollegeInfo");
    if (toggleInfoBtn && extraInfoBox) {
        toggleInfoBtn.addEventListener("click", function () {
            extraInfoBox.classList.toggle("visible");
            const isVisible = extraInfoBox.classList.contains("visible");
            toggleInfoBtn.textContent = isVisible ? "Hide College Highlights" : "Show More College Info";
        });
    }
}

/* ------------------------------------------------------------
   6. Faculty Interactions & Gallery Lightbox
   ------------------------------------------------------------ */
function initFacultyInteractions() {
    const facultyCards = document.querySelectorAll(".faculty-card");
    facultyCards.forEach(function (card) {
        card.addEventListener("mouseover", () => card.classList.add("highlighted"));
        card.addEventListener("mouseout", () => card.classList.remove("highlighted"));
    });
}

function initGalleryLightbox() {
    const galleryPhotos = document.querySelectorAll(".gallery-grid .photo");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (galleryPhotos.length === 0 || !lightbox) return;

    galleryPhotos.forEach(function (card) {
        card.addEventListener("click", function () {
            const img = card.querySelector("img");
            const caption = card.querySelector("p");
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxCaption.textContent = caption ? caption.textContent : img.alt;
                lightbox.classList.add("open");
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
    }
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) lightbox.classList.remove("open");
    });
}

/* ------------------------------------------------------------
   7. Student Registration System (register.html)
   ------------------------------------------------------------ */
function evaluatePasswordStrength(pwd) {
    if (!pwd) return { label: "", cls: "" };
    const hasUpper = /[A-Z]/.test(pwd);
    const hasLower = /[a-z]/.test(pwd);
    const hasNum = /[0-9]/.test(pwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
    const score = [pwd.length >= 8, hasUpper, hasLower, hasNum, hasSpecial].filter(Boolean).length;

    if (pwd.length < 5 || score <= 2) {
        return { label: "Password Strength: Weak", cls: "strength-indicator strength-weak" };
    } else if (score <= 4) {
        return { label: "Password Strength: Medium", cls: "strength-indicator strength-medium" };
    }
    return { label: "Password Strength: Strong", cls: "strength-indicator strength-strong" };
}

function initRegistrationSystem() {
    const regForm = document.getElementById("registerForm");
    if (!regForm) return;

    const regName = document.getElementById("regName");
    const regNameCount = document.getElementById("regNameCount");
    const regEmail = document.getElementById("regEmail");
    const regPhone = document.getElementById("regPhone");
    const regPassword = document.getElementById("regPassword");
    const regConfirm = document.getElementById("regConfirmPassword");
    const strengthEl = document.getElementById("passwordStrength");
    const statusBox = document.getElementById("registerStatus");
    const resetBtn = document.getElementById("regResetBtn");

    const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
    };

    // Character counter + live validation
    regName.addEventListener("input", function () {
        const len = regName.value.trim().length;
        regNameCount.textContent = regName.value.length + " characters";
        setErr("regNameError", len > 0 && len < 3 ? "Name must be at least 3 characters." : "");
    });

    regEmail.addEventListener("input", function () {
        const val = regEmail.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        setErr("regEmailError", val && !valid ? "Enter a valid email address." : "");
    });

    regPhone.addEventListener("input", function () {
        const val = regPhone.value.trim();
        const valid = /^[0-9]{10}$/.test(val);
        setErr("regPhoneError", val && !valid ? "Mobile number must be 10 digits." : "");
    });

    regPassword.addEventListener("input", function () {
        const info = evaluatePasswordStrength(regPassword.value);
        strengthEl.textContent = info.label;
        strengthEl.className = info.cls || "strength-indicator";
        if (regConfirm.value && regConfirm.value !== regPassword.value) {
            setErr("regConfirmError", "Passwords do not match.");
        } else {
            setErr("regConfirmError", "");
        }
    });

    regConfirm.addEventListener("input", function () {
        setErr("regConfirmError", regConfirm.value !== regPassword.value ? "Passwords do not match." : "");
    });

    regForm.addEventListener("submit", function (event) {
        event.preventDefault();
        ["regNameError", "regRollError", "regEmailError", "regPhoneError", "regBranchError", "regSemesterError", "regGenderError", "regPasswordError", "regConfirmError"].forEach(
            (id) => setErr(id, "")
        );
        statusBox.className = "form-status";
        statusBox.textContent = "";

        const name = regName.value.trim();
        const roll = document.getElementById("regRoll").value.trim();
        const email = regEmail.value.trim();
        const phone = regPhone.value.trim();
        const branch = document.getElementById("regBranch").value;
        const semester = document.getElementById("regSemester").value;
        const genderEl = document.querySelector('input[name="regGender"]:checked');
        const password = regPassword.value;
        const confirmPassword = regConfirm.value;

        let valid = true;

        if (name.length < 3) {
            setErr("regNameError", "Please enter your full name (min 3 characters).");
            valid = false;
        }
        if (roll === "") {
            setErr("regRollError", "Please enter your roll number.");
            valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setErr("regEmailError", "Please enter a valid email address.");
            valid = false;
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            setErr("regPhoneError", "Please enter a valid 10-digit mobile number.");
            valid = false;
        }
        if (branch === "") {
            setErr("regBranchError", "Please select your branch.");
            valid = false;
        }
        if (semester === "") {
            setErr("regSemesterError", "Please select your semester.");
            valid = false;
        }
        if (!genderEl) {
            setErr("regGenderError", "Please select your gender.");
            valid = false;
        }
        if (password.length < 5) {
            setErr("regPasswordError", "Password must be at least 5 characters.");
            valid = false;
        }
        if (password !== confirmPassword || confirmPassword === "") {
            setErr("regConfirmError", "Passwords do not match.");
            valid = false;
        }

        if (!valid) {
            statusBox.textContent = "Please fix the errors above before registering.";
            statusBox.className = "form-status error";
            return;
        }

        const studentsList = getStoredStudents();
        const duplicate = studentsList.find(
            (s) => s.roll.toLowerCase() === roll.toLowerCase() || s.email.toLowerCase() === email.toLowerCase()
        );

        if (duplicate) {
            statusBox.textContent = "A student with this Roll Number or Email Address is already registered.";
            statusBox.className = "form-status error";
            return;
        }

        const newStudent = {
            roll: roll,
            email: email,
            phone: phone,
            password: password,
            name: name,
            course: "B.Tech",
            branch: branch,
            semester: semester,
            gender: genderEl.value,
            batch: "2025–2029",
            session: "2026–2027",
            percentage: "N/A",
            totalMarks: "N/A",
            status: "Active",
            credits: "0 / 20",
            coursesCompleted: "0 / 9"
        };

        studentsList.push(newStudent);
        saveStoredStudents(studentsList);

        statusBox.innerHTML = 'Registration successful! <a href="loginform.html">Click here to Login</a>';
        statusBox.className = "form-status success";
        regForm.reset();
        regNameCount.textContent = "0 characters";
        strengthEl.textContent = "";
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            regForm.reset();
            regNameCount.textContent = "0 characters";
            strengthEl.textContent = "";
            ["regNameError", "regRollError", "regEmailError", "regPhoneError", "regBranchError", "regSemesterError", "regGenderError", "regPasswordError", "regConfirmError"].forEach(
                (id) => setErr(id, "")
            );
            statusBox.className = "form-status";
            statusBox.textContent = "";
        });
    }
}

/* ------------------------------------------------------------
   8. Advanced Login System (loginform.html)
   ------------------------------------------------------------ */
function initLoginSystem() {
    const loginBtn = document.getElementById("loginBtn");
    if (!loginBtn) return;

    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberCheckbox = document.getElementById("rememberMe");
    const loginMessage = document.getElementById("loginMessage");

    // Restore remembered username if Remember Me was used
    const remembered = localStorage.getItem("gcetRememberedUser");
    if (remembered && usernameInput) {
        usernameInput.value = remembered;
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    let failedAttempts = 0;
    const maxAttempts = 3;

    loginBtn.addEventListener("click", function () {
        const identifier = usernameInput.value.trim();
        const password = passwordInput.value;

        if (identifier === "" || password === "") {
            loginMessage.textContent = "Please enter both Roll Number/Email and Password.";
            loginMessage.className = "form-status error";
            return;
        }

        const studentsList = getStoredStudents();
        const student = studentsList.find(
            (s) =>
                (s.roll.toLowerCase() === identifier.toLowerCase() ||
                    (s.email && s.email.toLowerCase() === identifier.toLowerCase())) &&
                s.password === password
        );

        if (student) {
            if (rememberCheckbox && rememberCheckbox.checked) {
                localStorage.setItem("gcetRememberedUser", identifier);
            } else {
                localStorage.removeItem("gcetRememberedUser");
            }

            sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
            sessionStorage.setItem("justLoggedIn", "true");
            loginMessage.textContent = "Login successful! Redirecting to dashboard...";
            loginMessage.className = "form-status success";
            window.location.href = "student-portal.html";
        } else {
            failedAttempts++;
            if (failedAttempts >= maxAttempts) {
                loginBtn.disabled = true;
                loginMessage.textContent = "Too many failed attempts. Login disabled for 15 seconds.";
                loginMessage.className = "form-status error";
                setTimeout(function () {
                    failedAttempts = 0;
                    loginBtn.disabled = false;
                    loginMessage.textContent = "You can try logging in again now.";
                }, 15000);
            } else {
                loginMessage.textContent =
                    "Invalid credentials. Attempt " + failedAttempts + " of " + maxAttempts + ".";
                loginMessage.className = "form-status error";
            }
        }
    });
}

/* ------------------------------------------------------------
   9. Forgot Password Feature (forgot-password.html)
   ------------------------------------------------------------ */
function initForgotPassword() {
    const verifyBtn = document.getElementById("verifyEmailBtn");
    if (!verifyBtn) return;

    const fpEmail = document.getElementById("fpEmail");
    const resetFields = document.getElementById("resetPasswordFields");
    const resetSubmitBtn = document.getElementById("resetPassSubmitBtn");
    const fpStatus = document.getElementById("fpStatus");
    let matchedEmail = null;

    verifyBtn.addEventListener("click", function () {
        const emailVal = fpEmail.value.trim();
        document.getElementById("fpEmailError").textContent = "";
        fpStatus.className = "form-status";
        fpStatus.textContent = "";

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            document.getElementById("fpEmailError").textContent = "Please enter a valid email address.";
            return;
        }

        const studentsList = getStoredStudents();
        const found = studentsList.find(
            (s) => s.email && s.email.toLowerCase() === emailVal.toLowerCase()
        );

        if (found) {
            matchedEmail = found.email;
            resetFields.style.display = "block";
            fpEmail.readOnly = true;
            verifyBtn.style.display = "none";
            fpStatus.textContent = "Email verified for " + found.name + ". Enter your new password below.";
            fpStatus.className = "form-status success";
        } else {
            fpStatus.textContent = "No student account found with that email address.";
            fpStatus.className = "form-status error";
        }
    });

    if (resetSubmitBtn) {
        resetSubmitBtn.addEventListener("click", function () {
            const newPass = document.getElementById("fpNewPassword").value;
            const confirmPass = document.getElementById("fpConfirmPassword").value;
            document.getElementById("fpNewPassError").textContent = "";
            document.getElementById("fpConfirmPassError").textContent = "";

            let valid = true;
            if (newPass.length < 5) {
                document.getElementById("fpNewPassError").textContent = "Password must be at least 5 characters.";
                valid = false;
            }
            if (newPass !== confirmPass) {
                document.getElementById("fpConfirmPassError").textContent = "Passwords do not match.";
                valid = false;
            }
            if (!valid || !matchedEmail) return;

            const studentsList = getStoredStudents();
            const updatedList = studentsList.map((s) =>
                s.email && s.email.toLowerCase() === matchedEmail.toLowerCase()
                    ? { ...s, password: newPass }
                    : s
            );
            saveStoredStudents(updatedList);

            fpStatus.innerHTML = 'Password updated successfully! <a href="loginform.html">Login now</a>';
            fpStatus.className = "form-status success";
            resetFields.style.display = "none";
        });
    }
}

/* ------------------------------------------------------------
   10. Student Portal: Session, Edit Profile, Change Password, Logout
   ------------------------------------------------------------ */
function initStudentPortal() {
    if (!document.body.classList.contains("dashboard-page")) return;

    const storedData = sessionStorage.getItem("loggedInStudent");
    if (!storedData) {
        window.location.href = "loginform.html";
        return;
    }

    let student = JSON.parse(storedData);

    const renderProfile = (stu) => {
        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el && value !== undefined) el.textContent = value;
        };

        setText("welcomeMessage", "Welcome, " + stu.name + "!");
        setText("studentBatchLabel", "BATCH " + (stu.batch || "2025–2029") + " · " + (stu.semester || "Third Semester").toUpperCase());
        setText("studentCourseTop", stu.course === "B.Tech" ? "Bachelor of Technology" : (stu.course || "Bachelor of Technology"));
        setText("studentName", stu.name);
        setText("studentRoll", stu.roll);
        setText("studentEmail", stu.email || "Not provided");
        setText("studentPhone", stu.phone || "Not provided");
        setText("studentCourse", stu.course || "B.Tech");
        setText("studentBranch", stu.branch);
        setText("studentSemester", stu.semester);
        setText("studentBatch", stu.batch || "2025–2029");
        setText("studentSession", stu.session || "2026–2027");
        setText("resultPercentage", stu.percentage || "N/A");
        setText("resultTotalMarks", stu.totalMarks || "N/A");
        setText("resultStatus", stu.status || "Active");
        setText("resultCredits", stu.credits || "20 / 20");
        setText("resultCourses", stu.coursesCompleted || "9 / 9");
    };

    renderProfile(student);

    // Welcome notification after login
    const toast = document.getElementById("welcomeNotification");
    if (toast && sessionStorage.getItem("justLoggedIn") === "true") {
        toast.textContent = "Welcome back, " + student.name + "! You are logged in as " + student.roll + ".";
        toast.classList.add("visible");
        sessionStorage.removeItem("justLoggedIn");
    }

    // Edit Profile
    const editBtn = document.getElementById("editProfileBtn");
    const editForm = document.getElementById("editProfileForm");
    const saveProfileBtn = document.getElementById("saveProfileBtn");
    const cancelProfileBtn = document.getElementById("cancelProfileBtn");
    const profileStatus = document.getElementById("profileUpdateStatus");

    if (editBtn && editForm) {
        editBtn.addEventListener("click", function () {
            document.getElementById("editName").value = student.name || "";
            document.getElementById("editEmail").value = student.email || "";
            document.getElementById("editPhone").value = student.phone || "";
            profileStatus.className = "form-status";
            profileStatus.textContent = "";
            editForm.style.display = "block";
        });
    }

    if (cancelProfileBtn && editForm) {
        cancelProfileBtn.addEventListener("click", () => {
            editForm.style.display = "none";
        });
    }

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener("click", function () {
            const newName = document.getElementById("editName").value.trim();
            const newEmail = document.getElementById("editEmail").value.trim();
            const newPhone = document.getElementById("editPhone").value.trim();

            if (newName.length < 3) {
                profileStatus.textContent = "Name must be at least 3 characters.";
                profileStatus.className = "form-status error";
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
                profileStatus.textContent = "Please enter a valid email address.";
                profileStatus.className = "form-status error";
                return;
            }
            if (!/^[0-9]{10}$/.test(newPhone)) {
                profileStatus.textContent = "Mobile number must be 10 digits.";
                profileStatus.className = "form-status error";
                return;
            }

            const studentsList = getStoredStudents();
            const emailTaken = studentsList.some(
                (s) => s.roll !== student.roll && s.email && s.email.toLowerCase() === newEmail.toLowerCase()
            );
            if (emailTaken) {
                profileStatus.textContent = "That email address is already used by another student.";
                profileStatus.className = "form-status error";
                return;
            }

            student = { ...student, name: newName, email: newEmail, phone: newPhone };
            const updatedList = studentsList.map((s) => (s.roll === student.roll ? student : s));
            saveStoredStudents(updatedList);
            sessionStorage.setItem("loggedInStudent", JSON.stringify(student));

            renderProfile(student);
            profileStatus.textContent = "Profile updated successfully!";
            profileStatus.className = "form-status success";
            setTimeout(() => {
                editForm.style.display = "none";
            }, 1000);
        });
    }

    // Change Password
    const changePassBtn = document.getElementById("changePassBtn");
    const cpStatus = document.getElementById("cpStatus");
    if (changePassBtn) {
        changePassBtn.addEventListener("click", function () {
            const currentPass = document.getElementById("cpCurrent").value;
            const newPass = document.getElementById("cpNew").value;
            const confirmPass = document.getElementById("cpConfirm").value;

            if (!currentPass || !newPass || !confirmPass) {
                cpStatus.textContent = "Please fill in all password fields.";
                cpStatus.className = "form-status error";
                return;
            }
            if (currentPass !== student.password) {
                cpStatus.textContent = "Current password is incorrect.";
                cpStatus.className = "form-status error";
                return;
            }
            if (newPass.length < 5) {
                cpStatus.textContent = "New password must be at least 5 characters.";
                cpStatus.className = "form-status error";
                return;
            }
            if (newPass !== confirmPass) {
                cpStatus.textContent = "New password and confirmation do not match.";
                cpStatus.className = "form-status error";
                return;
            }

            student = { ...student, password: newPass };
            const studentsList = getStoredStudents().map((s) => (s.roll === student.roll ? student : s));
            saveStoredStudents(studentsList);
            sessionStorage.setItem("loggedInStudent", JSON.stringify(student));

            cpStatus.textContent = "Password changed successfully!";
            cpStatus.className = "form-status success";
            document.getElementById("changePasswordForm").reset();
        });
    }

    // Logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to logout?")) {
                sessionStorage.removeItem("loggedInStudent");
                window.location.href = "loginform.html";
            }
        });
    }
}

/* ------------------------------------------------------------
   11. Student Marks Calculator (5 Subjects)
   ------------------------------------------------------------ */
function initMarksCalculator() {
    const calcBtn = document.getElementById("calculateMarksBtn");
    const resetCalcBtn = document.getElementById("resetMarksBtn");
    if (!calcBtn) return;

    const resultBox = document.getElementById("marksResultBox");
    const errorBox = document.getElementById("marksError");

    calcBtn.addEventListener("click", function () {
        const subjectIds = ["sub1", "sub2", "sub3", "sub4", "sub5"];
        let total = 0;

        errorBox.className = "form-status";
        errorBox.textContent = "";

        for (let i = 0; i < subjectIds.length; i++) {
            const rawVal = document.getElementById(subjectIds[i]).value.trim();
            const mark = Number(rawVal);

            if (rawVal === "" || isNaN(mark) || mark < 0 || mark > 100) {
                errorBox.textContent = "Please enter valid marks between 0 and 100 for all 5 subjects.";
                errorBox.className = "form-status error";
                resultBox.classList.remove("visible");
                return;
            }
            total += mark;
        }

        const percentage = (total / 500) * 100;
        let grade = "";
        if (percentage >= 90) grade = "A+ (Outstanding)";
        else if (percentage >= 80) grade = "A (Excellent)";
        else if (percentage >= 70) grade = "B (Very Good)";
        else if (percentage >= 60) grade = "C (Good)";
        else if (percentage >= 50) grade = "D (Pass)";
        else grade = "F (Needs Improvement)";

        resultBox.innerHTML =
            "<strong>Total Marks:</strong> " + total + " / 500<br>" +
            "<strong>Percentage:</strong> " + percentage.toFixed(2) + "%<br>" +
            "<strong>Grade:</strong> " + grade;
        resultBox.classList.add("visible");
    });

    if (resetCalcBtn) {
        resetCalcBtn.addEventListener("click", function () {
            ["sub1", "sub2", "sub3", "sub4", "sub5"].forEach((id) => {
                document.getElementById(id).value = "";
            });
            errorBox.className = "form-status";
            errorBox.textContent = "";
            resultBox.classList.remove("visible");
        });
    }
}

/* ------------------------------------------------------------
   12. Admission Form Validation (admission.html)
   ------------------------------------------------------------ */
function initAdmissionForm() {
    const admissionForm = document.getElementById("admissionForm");
    if (!admissionForm) return;

    const statusBox = document.getElementById("admissionStatus");
    const resetBtn = document.getElementById("admissionResetBtn");

    const setError = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
    };

    const clearAllErrors = () => {
        ["nameError", "emailError", "phoneError", "genderError", "courseError"].forEach((id) => setError(id, ""));
        statusBox.className = "form-status";
        statusBox.textContent = "";
    };

    admissionForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearAllErrors();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const course = document.getElementById("course").value;
        const genderSelected = document.querySelector('input[name="gender"]:checked');

        let isValid = true;
        if (fullName.length < 3) {
            setError("nameError", "Please enter your full name (at least 3 characters).");
            isValid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("emailError", "Please enter a valid email address.");
            isValid = false;
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            setError("phoneError", "Please enter a valid 10-digit mobile number.");
            isValid = false;
        }
        if (!genderSelected) {
            setError("genderError", "Please select your gender.");
            isValid = false;
        }
        if (course === "") {
            setError("courseError", "Please select a course.");
            isValid = false;
        }

        if (isValid) {
            statusBox.textContent = "Admission form submitted successfully for " + fullName + " (" + course + ")!";
            statusBox.className = "form-status success";
        } else {
            statusBox.textContent = "Please fix the highlighted errors above before submitting.";
            statusBox.className = "form-status error";
        }
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            admissionForm.reset();
            clearAllErrors();
        });
    }
}