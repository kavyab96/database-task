const express = require('express');
const router =express.Router();
const postController =require('../controllers/postController')
const validatePost =require('../middleware/validatePost')

router.get('/getPosts',postController.getPosts);
router.post('/addPosts',validatePost,postController.addPosts);
router.patch('/:id',postController.partialUpdateProduct);
router.delete('/delPosts/:id',postController.delPosts);


module.exports=router;