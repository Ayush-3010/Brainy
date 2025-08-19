import mongoose, { mongo } from "mongoose"
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})

const contentSchema = new Schema({
    type: {type: String, required: true},
    link: {type: String, required: true},
    title: {type: String, required: true},
    tags: [{type: mongoose.Types.ObjectId, ref: 'Tag'}],
    userId: {type: mongoose.Types.ObjectId, ref: 'User', required: true}
})

const tagSchema = new Schema({
    title: {type: String, reuqired: true, unique: true}
})

const linkSchema = new Schema({
    hash: {type: String, required: true},
    userId: {type: mongoose.Types.ObjectId, ref: 'User', reuired: true, unique: true}
})

export const User = mongoose.model('User',userSchema);
export const Content = mongoose.model('Content',contentSchema);
export const Tag = mongoose.model('Tag',tagSchema);
export const Links = mongoose.model('Links',linkSchema);
