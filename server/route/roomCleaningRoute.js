const express = require("express");
const { 
    userRegister, 
    userdelted, 
    userUpdate 
} = require("../controller/roomCleaningController");

const router = express.Router();

// Create User
router.post("/user-register", userRegister);

// Update User
router.put("/user-update/:id", userUpdate);

// Delete User
router.delete("/user-deleted/:id", userdelted);

module.exports = router;