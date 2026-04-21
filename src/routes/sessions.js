import { Router } from "express";
import User from "../models/User.js";
import { createHash, isValidPassword } from "../utils/hash.js";
import jwt from "jsonwebtoken";
import passport from "passport";

const router = Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { first_name, last_name, email, age, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).send("User already exists");

  const user = await User.create({
    first_name,
    last_name,
    email,
    age,
    password: createHash(password)
  });

  res.send(user);
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).send("User not found");

  if (!isValidPassword(user, password))
    return res.status(400).send("Invalid password");

  const token = jwt.sign(
    { id: user._id, email: user.email },
    "secretJWT",
    { expiresIn: "1h" }
  );

  res.cookie("token", token, { httpOnly: true });

  res.send("Logged in");
});

// CURRENT
router.get(
  "/current",
  passport.authenticate("current", { session: false }),
  (req, res) => {
    res.send(req.user);
  }
);

export default router;