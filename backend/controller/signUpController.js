// Controller for user Signup page

const UserModel = require('../models/signUpModel')
const bcrypt = require('bcrypt')

const postUserSignup = async (req, res) => {
  const { username, email, phone, userType, password } = req.body

  // Alphanumeric password validation with Special character
  const alphanumericRegex =
    /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/

  if (!password.match(alphanumericRegex)) {
    return res.status(400).json({
      success: false,
      message:
        'Password must be alphanumeric and contain at least one special character.',
    })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  // Check if user already registered
  const checkPrevUser = await UserModel.findOne({ email }).select('-password')

  if (checkPrevUser) {
    return res.status(400).json({
      success: false,
      message: `Email already exists. Please use a different email or login to your account.`,
    })
  }

  const result = await UserModel.create({
    username,
    email,
    password: hashedPassword,
    phone,
    userType,
    emailVerified: true, // Email is automatically verified on signup
  })

  res.status(201).json({
    success: true,
    message: `Account created successfully. You can now login.`,
  })
}

module.exports = {
  postUserSignup,
}
