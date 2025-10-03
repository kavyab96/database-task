
const Post = require("../models/postModel");

// getting all posts
exports.getPosts = async (req, res) => {
    try {
        const { search } = req.query;

        let posts;
        if (search) {
            //filtering data based on 'search'
            posts = await Post.find({
                title: { $regex: search, $options: "i" }
            })
        } else {
            posts = await Post.find();
        }
        if (posts.length === 0) {
            return res.status(404).json({ message: "No post found" })
        }
        res.status(200).json({ message: "Posts retrieved successfully", posts })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Server Error", error: error.message })
    }

}

//cretate new post
exports.addPosts = async (req, res) => {
    try {

        const { title, content } = req.body

        const newPost = new Post({ title, content });
        await newPost.save();
        res.status(201).json({ success: true, message: 'Nwe Post Created Successfully', post: newPost })

    } catch (error) {
        return res.status(500).json({ success: false, message: "Server Error", error: error.message })
    }

}

// //partial update
exports.partialUpdateProduct = async (req, res) => {

    try {

        const { id } = req.params;
        const updates = req.body

        const post = await Post.findByIdAndUpdate(
            id, updates, { new: true, runValidators: true }
        )
        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }

        return res.status(200).json({ message: "Post partially updated successfully ", post: post })


    } catch (error) {
         return res.status(500).json({ success: false, message: "Server Error", error: error.message })
    }


}

// //delete item
exports.delPosts = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndDelete(id)
        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }
        res.status(200).json({success:true, message: "Post deleted successfully"})
    } catch (error) {
         return res.status(500).json({ success: false, message: "Server Error", error: error.message })
    }

}