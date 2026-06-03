import './AddPost.css';
import axios from "axios";
import { useState } from "react";

const AddPost = (props) => {

// We want to gather data from text area so starting with usestate
    const [postContent, setPostContent] = useState('')

    // We need to send the data we gathered and we need a function for it 
    const addPost = (e) => {
        e.preventDefault();
        // if the post is empty, dont do enything
        if(!postContent) {
            return;
        }

        axios.post("https://akademia108.pl/api/social-app/post/add", {
            content:  postContent
        })
        .then(()=>{
            props.getPrevPosts();
            // After updating the post, change the state to empty again - nothing in the textarea
            setPostContent('');
        })
        .catch((error) => {
            console.log(error);
        })

    }
    return (
        <form className="AddPostForm" onSubmit={addPost}>
            {/* Using onChange and adding setPostcontent to update our state when the value of the field changes  */}
            <textarea placeholder="Add Post..." onChange={(e)=>setPostContent(e.target.value)} value={postContent}></textarea>
            <button className='btn'>Add</button>
        </form>
    )
}

export default AddPost;