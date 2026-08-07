import mongoose from 'mongoose'
import User from './user.model'


const commentSchema = new mongoose.Schema({
    content:{
        type:String,
        min:1,
        max:500,
    },
    likes:{
        type:Number,
        default:0,

    },
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:User
    },

})

const Comment = mongoose.model("Comment", commentSchema);

export default Comment;
