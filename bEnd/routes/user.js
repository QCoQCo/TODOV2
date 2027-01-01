import express,{Router} from 'express';
import db from "../config/db.js";
import { hashPassword } from "../config/password.js";

const userRoute=express.Router();

userRoute.get('/users',async(req,res)=>{
    const q = "SELECT id, username, nickname, userId, email FROM users";

    try {  
        const[data]=await db.query(q);
        return res.json(data);
    } catch (err) {
        res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
        // return res.json(err);
    }
});

userRoute.post("/users", async (req, res) => {
    const q = "INSERT into users (username, nickname, userId, password, email) values (?, ?, ?, ?, ?)";
    const {username,nickname,userId,password,email}=req.body;

    try {
        await db.execute(q, [username, nickname, userId, await hashPassword(password), email]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "유저 추가에 실패했습니다." });
    }
});

userRoute.delete("/users", async (req,res)=>{
    const q="DELETE FROM users WHERE id = ?";

    try {
        await db.execute(q, [req.body.id]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "유저 삭제에 실패했습니다." });
    }
});

userRoute.put("/users", async (req, res) => {
    // 비밀번호를 입력하지 않으면 기존 비밀번호를 유지
    const q = "UPDATE users SET username = ?, nickname = ?, password = COALESCE(?, password), email = ? WHERE userId = ?";
    const {username,nickname,password,email,userId}=req.body;

    try {
        await db.execute(q, [username,nickname,password ? await hashPassword(password) : null,email,userId]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "작업 수정에 실패했습니다." });
    }
});
// app.post("/userSignup", (req, res) => {
//     const q = "insert into users (name, nickname, userId, password, email) values (?)";
//     const values = [req.body.name, req.body.nickname, req.body.userId, req.body.password, req.body.email];
  
//     db.query(q, [values], (err, data) => {
//         if (err) return res.json(err);
//         return res.json(data);
//     });
// });

export default userRoute;

//임포트 시킬것