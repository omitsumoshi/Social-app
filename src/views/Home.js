import { useEffect, useState } from "react";
import axios from "axios";
import Post from "../components/Post"
import './Home.css';
import AddPost from "../components/AddPost";
import FollowRecommendation from "../components/FollowRecommendation";

const Home = (props) => {

    const [posts, setPosts] = useState([]);

    const getLatestPosts = () => {
        axios.post("https://akademia108.pl/api/social-app/post/latest")
        .then((res) =>{
            setPosts(res.data);
        })
        .catch((error) => {
            console.log(error);
        })
    };

      const getPrevPosts = () => {
        axios.post("https://akademia108.pl/api/social-app/post/newer-then", {
            // We want the first post, which is the post that was added
            date: posts[posts[0]].created_at
       })
        .then((res) =>{
            setPosts(res.data.concat(posts));
        })
        .catch((error) => {
            console.log(error);
        })
    };

       const getNextPosts = () => {
        axios.post("https://akademia108.pl/api/social-app/post/older-then", {
            date: posts[posts.length-1].created_at
       })
        .then((res) =>{
            setPosts(posts.concat(res.data ));
        })
        .catch((error) => {
            console.log(error);
        })
    };

useEffect(() =>{
    getLatestPosts();
}, [props.user])

    return (
        <div className="home">
            {/* If the user is logged in, the option to add post will appear */}
            {props.user && <AddPost  getPrevPosts={getPrevPosts} />}
            {props.user && <FollowRecommendation user={props.user} getLatestPosts={getLatestPosts} posts={posts}/>}
            <div className="postList">
                {posts.map((post) => {
                    return <Post post={post} key={post.id} user={props.user} setPosts={setPosts} getLatestPosts={getLatestPosts}/>
                })}
                <button className="btn loadMore" onClick={getNextPosts}>Load more posts</button>
            </div>
        </div>
    )
}

export default Home;