const User = require("../model/user");
const jwt = require("jsonwebtoken");

// 🔥 Generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "60d" });
};

// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      avatar,
      role,
      companyName,
      companyDescription,
      companyLogo,
      resume,
    } = req.body;

    // Check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create user (role-based fields)
    const user = await User.create({
      name,
      email,
      password,
      role,
      avatar,

      // ✅ Only employer
      companyName: role === "employer" ? companyName : "",
      companyDescription: role === "employer" ? companyDescription : "",
      companyLogo: role === "employer" ? companyLogo : "",

      // ✅ Only jobseeker
      resume: role === "jobseeker" ? resume : "",
    });

    // 🔥 Avatar fix (external vs local)
    const avatarUrl = user.avatar?.startsWith("http")
      ? user.avatar
      : user.avatar
      ? `${req.protocol}://${req.get("host")}/uploads/${user.avatar}`
      : "";

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: avatarUrl,
      role: user.role,
      token: generateToken(user._id),

      companyName: user.companyName || "",
      companyDescription: user.companyDescription || "",
      companyLogo: user.companyLogo || "",
      resume: user.resume || "",
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    // Validate user + password
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 🔥 Avatar fix
    const avatarUrl = user.avatar?.startsWith("http")
      ? user.avatar
      : user.avatar
      ? `${req.protocol}://${req.get("host")}/uploads/${user.avatar}`
      : "";

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),

      avatar: avatarUrl,

      companyName: user.companyName || "",
      companyDescription: user.companyDescription || "",
      companyLogo: user.companyLogo || "",
      resume: user.resume || "",
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= GET LOGGED-IN USER =================
exports.getMe = async (req, res) => {
  res.json(req.user);
};