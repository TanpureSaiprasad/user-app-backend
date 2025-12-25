const express = require('express');
const UserController = require('../Controllers/user');

const router = express.Router();

router.get('/allUsers', UserController.getAllUser);// to get all users

router.get('/getUser/:id', UserController.getUserById);// to get user by ID

router.post('/saveUser', UserController.saveUser);// to save new user data

router.put('/updateUser/:id', UserController.updateUser);// to update user data

router.patch('/updateUserName/:id', UserController.updateUserName);// to update user small pice data

router.delete('/deleteUser/:id', UserController.deleteUser);// to delete user by ID

module.exports = router; 