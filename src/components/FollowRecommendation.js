import { useEffect, useState } from "react";
import axios from "axios";
import './FollowRecommendation.css'

const FollowRecommendation =(props) => {
    const [recommendations, setRecommendations] = useState([]);

    const getRecommendations = () => {
        axios.post('https://akademia108.pl/api/social-app/follows/recommendations')
        .then((res)=>{
            setRecommendations(res.data)
        })
        .catch((error) => {
            console.log(error)
        });
    };

    useEffect(()=>{
         getRecommendations()
    }, [props.posts]);

    const follow = (id) => {
        axios.post('https://akademia108.pl/api/social/app/follows/follow', {
            leader_id: id
        }).then(()=>{
            props.getLatestPosts();
        }).catch((error)=>{
            console.error(error)
        });

    }
    return 
    <div className="followRecommendation">
        {recommendations.map(recommendation=> {
            return (
                <div className="followRecommendations" key={recommendation.id}>
                    <img src={recommendation.avatar_url} alt={recommendation.username}></img> 
                    <h3>{recommendation.username}</h3>
                    <button classname="btn" onClick={()=>follow(recommendation.id)}>Follow</button>
                    </div>
            )
        })}
    </div>;
};

export default FollowRecommendation;