// This controller allows admin to Update users Email

const UserModel = require('../models/signUpModel')

const updateUserEmail = async (req, res) => {
  const { userId, newEmail } = req.body

  if (!userId || !newEmail) {
    return res.status(400).json({
      success: false,
      message: 'User ID and new email are required',
    })
  }

  try {
    const result = await UserModel.findByIdAndUpdate(
      { _id: userId },
      { email: newEmail },
      {
        new: true,
        runValidators: true,
      }
    )

    res.status(200).json({
      success: true,
      message: `Email updated successfully`,
      data: result,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update email',
    })
  }
}

module.exports = updateUserEmail
