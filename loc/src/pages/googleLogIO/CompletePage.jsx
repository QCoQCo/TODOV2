import { useEffect, useState, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../data';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const CompletePage = () => {
    const navigate=useNavigate();
    const {login}=useContext(AuthContext);
    const [status,setStatus]=useState('구글 로그인 중...');
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    // console.log(code);
    // console.log(jwtDecode(code));
    // const handleOAuth2Callback = () => {
    //     const hashParams = new URLSearchParams(window.location.hash.substring(1));
    //     const accessToken = hashParams.get('access_token');
    //     console.log(accessToken)
    //     if (accessToken) {
    //         fetch('http://localhost:4000/googleLogin', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json'
    //             },
    //             body: JSON.stringify({ token: accessToken })
    //         })
    //             .then(response => response.json())
    //             .then(data => {
    //                 if (data.success) {
    //                     localStorage.setItem('jwt', data.jwt); // JWT 토큰을 로컬 스토리지에 저장
    //                     this.$router.push('/home');
    //                 } else {
    //                     alert('Authentication failed');
    //                 }
    //             });
    //     } else {
    //         alert('Failed to get access token from URL');
    //     }
    // };

    // const authorizationCode = url.searchParams.get("code");

    const handleGetAccessToken = async (authorizationCode) => {
        const res = await axios.post(
            `${API_URL}/googleAuth`,
            {
                authCode: authorizationCode,
            },
            {
                headers: { accept: `application/json` },
            },
        );
        return res.data;
    };
    useEffect(()=>{
        if (!code) {
            setStatus('인증 코드가 없습니다.');
            return;
        }
        handleGetAccessToken(code)
            .then((user) => {
                login(user);
                navigate('/', { replace: true });
            })
            .catch((error) => {
                console.error('구글 로그인 실패', error.response?.data ?? error);
                setStatus(error.response?.status === 404
                    ? '가입되지 않은 구글 계정입니다.'
                    : '구글 로그인에 실패했습니다.');
            });
    },[code]);
        return (
            <div className="CompletePage">
                <div className="CompletePage-inner">
                    <div className="CompletePage-inner-header">
                        <h2>{status}</h2>
                    </div>
                </div>
            </div>
        )
    }

    export default CompletePage;