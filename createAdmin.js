 const mongoose = require("mongoose");
const Admin = require("./models/Admin");

mongoose.connect("mongodb+srv://penreachsteam_db_user:Donovanlucky5%23@penreachsteam.xjgnjfs.mongodb.net/steam-lms?retryWrites=true&w=majority");

 async function create(){
  const admin = new Admin({
    name: "Admin",
    email: "admin@mail.com",
    password: "1234"
  });

  await admin.save();
  console.log("Admin created");
  process.exit();
}

create();