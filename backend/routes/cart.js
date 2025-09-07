const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// GET user cart
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.item');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// ADD item to cart
router.post('/add', auth, async (req, res) => {
  try {
    const { itemId, quantity = 1 } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const index = user.cart.findIndex(i => i.item.toString() === itemId);
    if (index >= 0) {
      // Item already in cart → increase quantity
      user.cart[index].quantity += quantity;
    } else {
      user.cart.push({ item: itemId, quantity });
    }

    await user.save();
    const updatedUser = await User.findById(req.user._id).populate('cart.item');
    res.json(updatedUser.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// REMOVE item from cart
router.post('/remove', auth, async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.cart = user.cart.filter(i => i.item.toString() !== itemId);
    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('cart.item');
    res.json(updatedUser.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// UPDATE item quantity
router.post('/update', auth, async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    if (!itemId || quantity < 1) {
      return res.status(400).json({ message: 'Invalid request' });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const index = user.cart.findIndex(i => i.item.toString() === itemId);
    if (index >= 0) {
      user.cart[index].quantity = quantity;
    } else {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    await user.save();
    const updatedUser = await User.findById(req.user._id).populate('cart.item');
    res.json(updatedUser.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
