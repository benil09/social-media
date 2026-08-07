import mongoose from 'mongoose'


const commentSchema = new mongoose.Schema({
    content:{
        type:String,
        min:1,
        max:500,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    likes:{
        type:Number,
        default:0,
        required:true
    },
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required:true
    },

})

const Comment = mongoose.model("Comment", commentSchema);

export default Comment;
