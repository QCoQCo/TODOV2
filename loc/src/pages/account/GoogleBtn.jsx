import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {GoogleOAuthProvider,GoogleLogin} from "@react-oauth/google"
import { jwtDecode } from "jwt-decode"
import axios from "axios";
import { AuthContext } from "../../data";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const GoogleBtn=()=>{
    const navigate=useNavigate();
    const {login:authLogin}=useContext(AuthContext);
    const clientId=import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const redirectUrl=import.meta.env.VITE_GOOGLE_REDIRECT_URI;
    const [userInfo,setUserInfo]=useState(null);
    const toMain=()=>{
        navigate('/');
        window.location.reload();
    };
    const handleGoogleLogin=async(credentialRes)=>{
        const user=jwtDecode(credentialRes.credential);
        setUserInfo(user);
        // console.log(jwtDecode(credentialRes.credential));
        localStorage.setItem('googleToken',credentialRes.credential);
        //const res=await axios.post('http://localhost:4000/userLogIO/googleLogin'
        // await axios.post("http://localhost:4000/googleAuth",{
        //     authCode:credentialRes.credential,
        // },{
        //     headers:{accept: `application/json`},
        // });
        try {
            const res=await axios.post(`${API_URL}/googleLogin`,{
                credential:credentialRes.credential,
                // authCode:credentialRes.code,
            });
            authLogin(res.data);
            toMain();
        } catch (error) {
            console.log('Login Failed',error.response?.data??error);
        }
    };

    const handleGoogleLoginError=()=>{
        console.log('Login Failed');
    };



    return(
        <>
            <GoogleOAuthProvider clientId={clientId}>
                <GoogleLogin
                    onSuccess={(credentialResponse)=>{
                        handleGoogleLogin(credentialResponse);
                    }}
                    onError={handleGoogleLoginError}
                    // redirect_uri={redirectUrl}
                />
            </GoogleOAuthProvider>
        </>
    )
};

export default GoogleBtn;