const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("../models/Admin");

mongoose.connect(
  "mongodb+srv://penreachsteam_db_user:Donovanlucky5%23@penreachsteam.xjgnjfs.mongodb.net/steam-lms"
);

async function initAdmin() {
  const exists = await Admin.findOne({ username: "admin" });

  if (exists) {
    console.log("❗ Admin already exists");
    process.exit();
  }

  const plainPassword = "admin123"; // 👈 SET YOUR PASSWORD HERE
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  await Admin.create({
    username: "admin",
    password: hashedPassword
  });

  console.log("✅ DEFAULT ADMIN CREATED");
  console.log("Username: admin");
  console.log("Password:", plainPassword);
  console.log("⚠️ Change this password later!");

  process.exit();
}

initAdmin();
