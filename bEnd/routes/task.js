import express,{Router} from 'express';
import { body,validationResult } from 'express-validator';
import db from "../config/db.js";

const taskRoute=express.Router();

// taskRoute.get('/tasks',async(req,res)=>{
//     const q = "SELECT * FROM tasks";

//     try {  
//         const[data]=await db.query(q);
//         return res.json(data);
//     } catch (err) {
//         res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
//         return res.json(error);
//     }
// });
taskRoute.get("/userTask", async (req,res)=>{
    const q="SELECT * FROM tasks WHERE userId = ?";
    const userId=req.query.userId;

    if (!userId) {
        return res.status(400).json({ error: '검색어를 입력해주세요.' });
    }

    try {
        const connection=await db.getConnection();
        const[r]=await connection.execute(q,[`${userId}`]);
        connection.release();
        res.json(r);
    } catch (error) {
        console.error('데이터베이스 쿼리 오류:', error);
        console.error(error.stack); // 스택 트레이스 로깅 추가
        res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
    }
});

taskRoute.get("/tasks", async (req,res)=>{
    const q="SELECT * FROM tasks WHERE id = ?";
    const id=req.query.id;

    if (!id) {
        return res.status(400).json({ error: '검색어를 입력해주세요.' });
    }

    try {
        const connection=await db.getConnection();
        const[r]=await connection.execute(q,[`${id}`]);
        connection.release();
        res.json(r);
    } catch (error) {
        console.error('데이터베이스 쿼리 오류:', error);
        console.error(error.stack); // 스택 트레이스 로깅 추가
        res.status(500).json({ error: '데이터베이스 오류가 발생했습니다.' });
    }
});

taskRoute.post("/tasks", async (req, res) => {
    const q = "INSERT into tasks (subject, memo, userId) values (?, ?, ?)";
    const {subject,memo,userId}=req.body;

    try {
        await db.execute(q, [subject, memo ?? null, userId]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "작업 추가에 실패했습니다." });
    }
});

taskRoute.delete("/tasks", async (req,res)=>{
    const q="DELETE FROM tasks WHERE id = ?";

    try {
        await db.execute(q, [req.body.id]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "작업 삭제에 실패했습니다." });
    }
});

taskRoute.put("/tasks", async (req, res) => {
    const q = "UPDATE tasks SET subject = ?, memo = ? WHERE id = ?";
    const {subject,memo,id}=req.body;

    try {
        await db.execute(q, [subject, memo ?? null, id]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "작업 수정에 실패했습니다." });
    }
});
taskRoute.put("/doneTask", async (req, res) => {
    const q = "UPDATE tasks SET done = ? WHERE id = ?";
    const {done,id}=req.body;

    try {
        await db.execute(q, [done ? 1 : 0, id]);
        return res.json({ message: "작업이 완료되었습니다." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "작업 수정에 실패했습니다." });
    }
});
export default taskRoute;

//임포트 시킬것