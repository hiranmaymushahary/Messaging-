import bcrypt from 'bcrypt';
import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        email : {
            type : String,
            required : [true , 'Email is required'],
            unique : [true , 'Email should be unique'],
            match : [
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                'Please fill a valid email address'
            ]
        },

        password : {
            type : String,
            required : [true , 'Pssword is required'],

        },

        username : {
            type : String,
            required : [true , 'username is required'],
            unique : [true , 'Your username should be unique'],
            minLength : [3 , 'username must be atleast 3 characters'],

        },

        avatar : {
            type : String
        }

    },

    {timestamps : true}
)

userSchema.pre('save' , function saveUser(){
    const user = this;
    user.avatar = `https://robohash.org/${user.username}`;
    const SALT = bcrypt.genSaltSync(9);
    const hashedPassword = bcrypt.hashSync(user.password , SALT);
    user.password = hashedPassword;
    
})

const User = mongoose.model('User' , userSchema);

export default User;