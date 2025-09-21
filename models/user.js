const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: true,
    },
    age: {
        type: Number
    },
    email: {
        type: String,
        required: true
    },
    aadharCardNumber: {
        type: Number,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['voter' , 'admin'],  
        default: 'voter'     
    }

    
});

const User = mongoose.model('User', userSchema);  // Create the menu item model
module.exports = User;