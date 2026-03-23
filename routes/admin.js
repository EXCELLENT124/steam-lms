const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// =======================
// SIGN UP
// =======================
 router.post("/signup", async (req, res) => {
  try {
    console.log("SIGNUP HIT:", req.body); // 👈 debug

    const { name, email, password } = req.body;

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      name,
      email,
      password: hashed
    });

    await newAdmin.save();

    console.log("ADMIN SAVED:", newAdmin); // 👈 debug

    res.status(201).json({ message: "Admin created successfully" });

  } catch (err) {
    console.log("SIGNUP ERROR:", err);
    res.status(500).json({ message: "Error creating admin" });
  }
});


// =======================
// LOGIN
// =======================
 router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("LOGIN HIT:", req.body);

    // find admin by email
    const admin = await Admin.findOne({ email });

    if (!admin) {
      console.log("ADMIN NOT FOUND");
      return res.send("Admin not found");
    }

    // compare password
    const match = await bcrypt.compare(password, admin.password);

    if (!match) {
      console.log("WRONG PASSWORD");
      return res.send("Incorrect password");
    }

    console.log("LOGIN SUCCESS");
    res.status(200).json({
  message: "Login success",
  admin: admin
});

    
  } catch (err) {
    console.log(err);
    res.send("Error logging in");
  }
});

module.exports = router;
