const express = require("express");
const router = express.Router();

const {
    createUser,
    getUsers,
    updateUser,
    deleteUser
} = require("../Controller/UserController");

router.post("/users/Insert", createUser);
router.get("/users/View", getUsers);
router.put("/users/Edit/:id", updateUser);
router.delete("/users/Delete/:id", deleteUser);

module.exports = router;