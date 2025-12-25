// logic, calculations, main code, functions related to user operations

const UserModel = require('../Models/user');

// function for Get all users
exports.getAllUser = async(req, res) => {   // use try catch for error handling
    try{
        const allUsers = await UserModel.find();
        res.json(allUsers);
        
    }catch(err){
        console.log(err);
        res.status(500).send('Server Error');
    }
}


// function for Get user by ID
exports.getUserById = async (req, res) => {
  const id = req.params.id; 
  const user = await UserModel.find({_id: id});

  if(user)
    res.json(user);
  else
    res.status(404).send('User not found');
}

exports.saveUser = async(req,res) => {
//    console.log('User data received:', req.body);
   const newUser = new UserModel(req.body);
   await newUser.save();
   res.send(newUser);
}

exports.updateUser = async (req, res) => {

    // console.log(`Update user with ID: ${req.params.id}`);
    const user = await UserModel.findOneAndUpdate({_id: req.params.id}, req.body, {new: true});
    res.json(user);
}

exports.updateUserName = async (req, res) => {

    console.log(`Update user name with ID: ${req.params.id} of name: ${req.body.name}`);
    const user = await UserModel.findOneAndUpdate({_id : req.params.id},{"name" : req.body.name}, {new: true});
    res.json(user);
}

exports.deleteUser = async (req, res) => {
    const user = await UserModel.findOneAndDelete({_id: req.params.id});
    res.json(user ? user : "User not found");
}