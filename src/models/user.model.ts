import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        minLength:5,
        maxLength:20,
        required: true,
        unique: true,
        trim: true,
    },
    email:{
        type:String,
        required: true,
        unique: true,
        trim: true,
        lowercase:true,
        validate: {
            validator: function(v:string) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: "Please enter a valid email address"
        }
    },
    role:{
        type:String,
        required: true,
        trim: true,
        enum: ["user", "admin"],
        default: "user",
    }
},{timestamps:true})

const User = mongoose.model("User", userSchema);

export default User;