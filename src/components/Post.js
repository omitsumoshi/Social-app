import './Post.css';
import { useState } from "react"
import axios from "axios";

const Post = (props) => {

    const [countLikes, setCountLikes] = useState(props.post.likes.length);

    const [deleteModalVisible, setDeleteModalVisible] = useState(false);

    const [doesUserLiked, setDoesUserLiked] = useState(props.post.likes.filter(like=>like.username === props.user?.username).length !== 0);

    const deletePost = (id) => {
        axios.post('https://akademia108.pl/api/social-app/post/delete', {
            post_id: id
        }). then(res=> {
                props.setPosts(posts=>{
                    // returning to state posts without the post that was deleted
                    return posts.filter(post=> post.id !==res.data.post.id);
                })

        }).catch.error((error) => {
            console.log(error);
        })
    }

    const likePost = (id, isLiked) =>{
        axios.post('https://akademia108.pl/api/social-app/post/' + (isLiked?'dislike':'like'), {
            post_id: id
        }).then(()=>{
            setCountLikes(countLikes + (isLiked? -1: 1));
            setDoesUserLiked(!isLiked)
        })
    }

       const unfollow = (id) => {
        axios.post('https://akademia108.pl/api/social/app/follows/disfollow', {
            leader_id: id
        }).then(()=>{
            props.getLatestPosts();
        }).catch((error)=>{
            console.error(error)
        });
    }




return (
    <div className="post">
        <div className='avatar'>
            <img src={props.post.user.avatar_url} alt={props.post.user.username}></img>
        </div>
        <div className="postData">
            <div className="postMeta">
                <div className="author">
                    {props.post.user.username}
                </div>
                 <div className="date ">
                    {props.post.created_at.substring(0, 10)}
                </div>
            </div>
            <div className="postContent">
                {props.post.content}
            </div>

            {props.user && props.user.username !== props.post.user.username &&(<button className='btn' onClick={()=>unfollow(props.post.user.id)}>Unfollow</button>)}

            <div className="likes">
                {/* The name of the logged in user has to be the same as post username in order to see delete button */}
                {props.user?.username === props.post.user.username &&<button className='btn'>Delete</button>}
                 {props.user && (<button className='btn' onClick={()=>likePost(props.post.id, doesUserLiked)}>
                    {doesUserLiked? 'Dislike' : 'Like'}</button> )}
                {countLikes}
            </div>
        </div>
        {deleteModalVisible && (<div className='deleteConfirmation'>
            <h3>Are you sure you want to delete this post?</h3>
            <button className='btn yes' onClick={()=>deletePost(props.post.id)}>Yes</button>
             <button className='btn no' onClick={()=>setDeleteModalVisible(false)}>No</button>

        </div>)}
    </div>
)
}

export default Post;