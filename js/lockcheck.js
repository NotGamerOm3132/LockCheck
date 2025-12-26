// ==========================
// PASSWORD STRENGTH CHECK
// ==========================
function checkStrength(password) {
    if (password.length < 8) {
        return "Invalid: Password must be at least 8 characters long.";
    }

    let u = 0, l = 0, d = 0, s = 0, el = 0;
    const specialChars = "@#$%^&*!";

    for (let char of password) {
        if (char >= "A" && char <= "Z") {
            u++;
        } else if (char >= "a" && char <= "z") {
            l++;
        } else if (char >= "0" && char <= "9") {
            d++;
        } else if (specialChars.includes(char)) {
            s++;
        } else {
            el++;
        }
    }

    if (el !== 0) {
        return "Invalid: Password contains invalid characters.";
    } else if (u === 0) {
        return "Weak: Must contain at least one uppercase letter.";
    } else if (l === 0) {
        return "Weak: Must contain at least one lowercase letter.";
    } else if (d === 0) {
        return "Fine: Must contain at least one digit.";
    } else if (s === 0) {
        return "Good: Must contain at least one special character.";
    } else {
        return "Strong";
    }
}

// ==========================
// PASSWORD GENERATOR
// ==========================
function generatePassword(strength = "strong") {
    const uChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lChars = "abcdefghijklmnopqrstuvwxyz";
    const sChars = "@#$%^&*!";
    const nChars = "0123456789";

    let res = "";

    function randomChar(str) {
        return str[Math.floor(Math.random() * str.length)];
    }

    if (strength === "weak") {
        for (let i = 0; i < 8; i++) {
            res += randomChar(lChars);
        }
    } else if (strength === "fine") {
        for (let i = 0; i < 4; i++) {
            res += randomChar(uChars) + randomChar(lChars);
        }
    } else if (strength === "good") {
        for (let i = 0; i < 4; i++) {
            res += randomChar(uChars) + randomChar(lChars);
        }
        res += randomChar(nChars);
    } else if (strength === "strong") {
        for (let i = 0; i < 4; i++) {
            res += randomChar(uChars) + randomChar(lChars);
        }
        res += randomChar(sChars) + randomChar(nChars);
    }

    return res;
}

const themeBtn = document.getElementById("theme-change");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
    body.classList.add("light-theme");
    themeBtn.textContent = "☀️";
}

// Toggle theme
themeBtn.addEventListener("click", () => {
    body.classList.toggle("light-theme");

    if (body.classList.contains("light-theme")) {
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme", "light");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    }
});
