import express,{Router} from 'express';
import db from "../config/db.js";
import { hashPassword, isHashed, verifyPassword } from "../config/password.js";
import axios from 'axios';
// import jwt from 'jsonwebtoken';


const logRoute=express.Router();

// 클라이언트에 비밀번호를 내보내지 않도록 조회 컬럼을 제한
const USER_COLUMNS='id, username, nickname, userId, email';

logRoute.post('/login',async(req,res)=>{
    const {userId,password}=req.body;

    if(!userId||!password){
        return res.status(400).json({ error: '아이디와 비밀번호를 입력해주세요.' });
    }

    try {
        const [rows]=await db.execute(
            `SELECT ${USER_COLUMNS}, password FROM users WHERE userId=? OR email=?`,
            [userId,userId]
        );
        for(const {password:stored,...user} of rows){
            if(!await verifyPassword(password,stored))continue;
            if(!isHashed(stored)){
                // 평문으로 저장된 기존 비밀번호를 해시로 전환 (실패해도 로그인은 진행)
                try {
                    await db.execute('UPDATE users SET password=? WHERE id=?',[await hashPassword(password),user.id]);
                } catch (error) {
                    console.error('비밀번호 해시 전환 오류:', error);
                }
            }
            return res.json(user);
        }
        return res.status(401).json({ error: '아이디 또는 비밀번호가 일치하지 않습니다.' });
    } catch (error) {
        console.error('로그인 오류:', error);
        return res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
    }
});

logRoute.post('/googleLogin',async(req,res)=>{
    const {credential}=req.body;

    if(!credential){
        return res.status(400).json({ error: '구글 인증 정보가 없습니다.' });
    }

    let email;
    try {
        // 서명과 만료는 구글이 확인하고, 이 앱에 발급된 토큰인지는 aud로 확인
        const {data}=await axios.get('https://oauth2.googleapis.com/tokeninfo',{ params:{ id_token:credential } });
        if(data.aud!==process.env.GOOGLE_CLIENT_ID||data.email_verified!=='true'){
            return res.status(401).json({ error: '구글 인증에 실패했습니다.' });
        }
        email=data.email;
    } catch (error) {
        console.error('구글 토큰 확인 오류:', error.response?.data ?? error.message);
        return res.status(401).json({ error: '구글 인증에 실패했습니다.' });
    }

    try {
        const [rows]=await db.execute(`SELECT ${USER_COLUMNS} FROM users WHERE email=?`,[email]);
        if(rows.length===0){
            console.log('Login Failed');
            return res.status(404).json({ error: '가입되지 않은 계정입니다.' });
        }
        console.log('Login Success');
        return res.json(rows[0]);
    } catch (error) {
        console.error('구글 로그인 오류:', error);
        return res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
    }
});

logRoute.post('/googleAuth',async(req,res)=>{
    const code=req.body.authCode;

    if(!code){
        return res.status(400).json({ error: '인증 코드가 없습니다.' });
    }

    try {
        const tokenRes=await axios.post(
            'https://oauth2.googleapis.com/token',
            new URLSearchParams({
                code,
                client_id:process.env.GOOGLE_CLIENT_ID,
                client_secret:process.env.GOOGLE_CLIENT_SECRET,
                redirect_uri:process.env.GOOGLE_REDIRECT_URI,
                grant_type:process.env.GOOGLE_GRANT_TYPE||'authorization_code',
            }),
            { headers:{ 'Content-Type':'application/x-www-form-urlencoded' } }
        );
        const accessToken=tokenRes.data.access_token;

        const googleRes=await axios.get('https://www.googleapis.com/oauth2/v2/userinfo',{
            headers:{ 'Authorization':`Bearer ${accessToken}` }
        });
        const userEmail=googleRes.data.email;

        const [rows]=await db.execute(`SELECT ${USER_COLUMNS} FROM users WHERE email=?`,[userEmail]);
        if(rows.length===0){
            console.log('does not exist');
            return res.status(404).json({ error: '가입되지 않은 계정입니다.', email: userEmail });
        }
        return res.json(rows[0]);
    } catch (error) {
        console.error('Auth Failed', error.response?.data ?? error);
        return res.status(401).json({ error: '구글 인증에 실패했습니다.' });
    }
});


export default logRoute;
