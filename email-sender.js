// email-sender.js
const nodemailer = require("nodemailer");

// ⚠️ Replace with your credentials or environment variables
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your_email@gmail.com",
    pass: "your_app_password", // use Gmail app password
  },
});

let mailOptions = {
  from: "your_email@gmail.com",
  to: "receiver_email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js using Nodemailer!",
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    return console.log("Error:", err);
  }
  console.log("Email sent:", info.response);
});
