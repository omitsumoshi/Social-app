import { useState } from 'react';
import './Login.css';
import axios from "axios";
import { Navigate } from 'react-router-dom';

const Login = (props) => {

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const [loginMessage, setLoginMessage] = useState('')

    const handleInputChange = (e) => {
        const target = e.target;
        const name = target.name;

        setFormData({
            ...formData,
            [name]:target.value,
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault();

         axios.post("https://akademia108.pl/api/social-app/user/login", {
            username: formData.username,
            password: formData.password
         })
        .then((res) =>{
// Obsluga komunikatow odnosnie logowanie-username/password required, wrong data
// Username field not filled in 
            if(Array.isArray(res.data.username)) {
                setLoginMessage(res.data.username[ 0])
    // Password not filled
            } else if(Array.isArray(res.data.password)) {
                setLoginMessage(res.data.password[ 0])
                // Data not correct username or password 
            } else if(res.data.error) {
                setLoginMessage( 'Incorrect user data')
            } else {
                // All good 
            setLoginMessage('')
            props.setUser(res.data)
            localStorage.setItem('user', JSON.stringify(res.data))
            }
        })
        .catch((error) => {
            console.log(error);
        });
    };
    return (
        <div className="login">
            /* If the user is logged in, redirect to Home page  */
            {props.user && <Navigate to="/" />}
            <form onSubmit={handleSubmit}>
                /* Warunkowe renderowanie. jest cos innego niz pusty ciag znakow, wyswietl message */
                {loginMessage && <h2>{loginMessage}</h2>}
                <input type="text" name="username" placeholder="User name" value={formData.username} onChange={handleInputChange} />
                 <input type="password" name="password" placeholder="User password" value={formData.password} onChange={handleInputChange} />
                 <button className="btn">Log in </button>
            </form>
        </div>
    )
}

export default Login;