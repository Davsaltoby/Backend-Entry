import express from "express";

import {
  addUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../Utilities/userUtility.js";

const router = express.Router();

//##### Add user #####

router.post("/", addUser);

//###### Get all users #####

router.get("/", getAllUsers);

//get user by id

router.get("/:id", getUserById);

//##### Update user #####

router.put("/:id", updateUser);

//##### Delete user #####

router.delete("/:id", deleteUser);

export default router;
