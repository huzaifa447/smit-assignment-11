const User = require('../models/User');

async function findSingleUser(req, res, next) {
  try {
    // Using req.query as requested
    // Example: /api/users/single?email=test@gmail.com
    const { email, id } = req.query;

    if (!email && !id) {
      return res.status(400).json({ success: false, message: 'Provide email or id in query' });
    }

    const user = await User.findOne(id ? { _id: id } : { email });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { findSingleUser };

