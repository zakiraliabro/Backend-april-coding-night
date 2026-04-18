const Users = require("../modules/usersModel");

// SIGNUP
const signupController = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        status: false,
        message: "All fields are required",
      });
    }

    // normalize email
    email = email.toLowerCase().trim();

    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: false,
        message: "Email already exists",
      });
    }

    const user = await Users.create({ username, email, password });

    res.status(201).json({
      status: true,
      message: "Signup successful",
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// LOGIN (ONLY ONE)
const loginController = async (req, res) => {
  try {
    let { email, password } = req.body;

    // 🔧 validation
    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required",
      });
    }

    // 🔧 normalize email
    email = email.toLowerCase().trim();

    // 🔍 find user
    const user = await Users.findOne({ email });

    console.log("LOGIN ATTEMPT:", { email, password });
    console.log("DB USER:", user);

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User not found",
      });
    }

    // 🔐 password check
    if (String(user.password).trim() !== String(password).trim()) {
      return res.status(401).json({
        status: false,
        message: "Wrong password",
      });
    }

    // ✅ success response
    return res.status(200).json({
      status: true,
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Login error:", error);

    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};

module.exports = { signupController, loginController };
