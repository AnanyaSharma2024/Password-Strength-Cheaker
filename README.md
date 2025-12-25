🔐 Password Strength Checker

A simple and interactive Password Strength Checker built using HTML, CSS, and JavaScript.
It allows users to check how strong their password is in real time and also provides an option to show or hide the password using an eye icon.

✨ Features

🔑 Password input field

👁 Show / Hide password toggle (eye icon inside input field)

📊 Real-time password strength detection

🎨 Color-based feedback:

Red → Weak password

Yellow → Medium password

Green → Strong password

🔄 Automatically resets border color when input is cleared

🖱 Submit button with arrow icon

🛠️ Technologies Used

HTML – Structure of the page

CSS – Styling, layout, and alignment

JavaScript – Logic for password strength and toggle functionality

📂 Project Structure
password-strength-checker/
│
├── index.html
├── style.css
├── script.js
├── eye-open.png
├── eye-close.png
└── arrow.png

⚙️ How It Works

User types a password in the input field.

JavaScript checks the length of the password:

Less than 4 characters → Weak

4 to 7 characters → Medium

8 or more characters → Strong

The input border color and message color change accordingly.

Clicking the eye icon toggles between password visibility.

When the input is cleared, the border resets to the default color.

🚀 How to Run the Project

Download or clone the repository.

Make sure all image files are in the same folder.

Open index.html in your browser.

Start typing a password and see the result instantly.

📌 Future Improvements (Optional)

Add regex-based strength checking (uppercase, numbers, symbols)

Add a strength progress bar

Add animations and transitions

Make it mobile responsive
