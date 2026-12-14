const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new Schema({
     email: {
        type: String,
        required: true,
    },
});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);
//Using PBKDF2 hashing algorithm for password hashing and salting. This is done by passport-local-mongoose plugin which adds username, hash and salt fields to the schema.