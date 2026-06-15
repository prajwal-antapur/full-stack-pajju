const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const createacc = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashpassword = await bcrypt.hash(password, 12);
    const response = await User.create({ name, password: hashpassword, email });
    res.send(response);
  } catch (error) {
    res.status(401).send(error.message);
  }
};

const loginacc = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usercheck = await User.findOne({ email });
    if (!usercheck) {
      throw new Error("Email is not found");
    }

    const comparepassword = await bcrypt.compare(password, usercheck.password);
    if (!comparepassword) {
      throw new Error("Password is invalid");
    }

    const token = jwt.sign({ id: usercheck._id }, process.env.SECRET_KEY || "default_secret");
    res.send({ message: `${usercheck.name} is login successful`, token });
  } catch (error) {
    res.status(401).send(error.message);
  }
};

module.exports = { createacc, loginacc };
