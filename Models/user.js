const mongoose = require('mongoose');

const UserModel = mongoose.Schema({
    name: String,
    email: String,
    gender: Boolean,
    contact: String,
});

module.exports = mongoose.model('users', UserModel);
