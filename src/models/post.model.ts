import mongoose from 'mongoose'
import User from './user.model';
import Comment from './comment.model';



const postSchema = new mongoose.Schema({
        caption:{
            type:String,
            minLength:1,
            maxLength:500,
            required:true,
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:User,
        },
        comment:{
            type:mongoose.Schema.Types.ObjectId,
            ref:Comment,
        },
        likes:{
            type:Number,
            default:0,
        }
},{timestamps:true})

const Post = mongoose.model("Post", postSchema);

export default Post;
