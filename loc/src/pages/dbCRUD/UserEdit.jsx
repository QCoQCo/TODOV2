import { useEffect,useState,useContext } from "react";
import { useParams } from "react-router-dom";
import { DataContext } from "../../data";
import './form-inner.css';

const UserEdit=({ title })=>{
    const{getSpecificUsser}=useContext(DataContext);
    const{userId}=useParams();
    useEffect(()=>{
        title(userId);
    });
    const[username,setUsername]=useState('');
    const[nickname,setNickname]=useState('');
    const[password,setPassword]=useState('');
    const[email,setEmail]=useState('');

    const onChangeName=(e)=>{
        setUsername(e.target.value);
    };
    const onChangeNick=(e)=>{
        setNickname(e.target.value);
    };
    const onChangePw=(e)=>{
        setPassword(e.target.value);
    };
    const onChangeEmail=(e)=>{
        setEmail(e.target.value);
    };
    
    const[user,setUser]=useState({});
    useEffect(()=>{
        getSpecificUsser(userId)
            .then(data=>
                setUser(data[0])
            ).catch(err=>console.error('데이터 가져오기 실패',err));
    },[getSpecificUsser, userId]);

    // useEffect(()=>{
    //     setUsername(user.username);
    //     setNickname(user.nickname);
    //     setPassword(user.password);
    //     setEmail(user.email);
    // },[user])

    const onClickSubmit=async()=>{
        const userFM={
            username:username?username:user.username,
            nickname:nickname?nickname:user.nickname,
            userId,
            password,
            email:email?email:user.email
        };

        try {
            const res=await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/users`,{
                method:'PUT',
                headers: { 'Content-Type': 'application/json;charset=utf-8' },
                body: JSON.stringify(userFM),
            });
            const data=await res.json();
            if(!res.ok)throw new Error(data.error);
            // 요청이 끝난 뒤에 이동해야 요청이 취소되지 않음
            window.location.replace('/db/user-set');
        } catch (error) {
            console.error('유저 수정 실패',error);
            alert(error.message||'유저 수정에 실패했습니다.');
        }
    };

    return(
        <div className="UserEdit">
            <div className="wrapper">
                <div className="form-inner">
                    <div>
                        <label htmlFor="username">이름</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            placeholder={user.username}
                            onChange={onChangeName}
                        />
                    </div>
                    <div>
                        <label htmlFor="usernick">닉네임</label>
                        <input
                            type="text"
                            id="usernick"
                            value={nickname}
                            placeholder={user.nickname}
                            onChange={onChangeNick}
                        />
                    </div>
                    <div>
                        <label htmlFor="userId">아이디 {userId}</label>
                    </div>
                    <div>
                        <label htmlFor="password">비밀번호</label>
                        <input
                            type="text"
                            id="password"
                            value={password}
                            placeholder="변경할 때만 입력"
                            onChange={onChangePw}
                        />
                    </div>
                    <div>
                        <label htmlFor="email">이메일</label>
                        <input
                            type="text"
                            id="email"
                            value={email}
                            placeholder={user.email}
                            onChange={onChangeEmail}
                        />
                    </div>
                </div>
                <div className="submit">
                    <button onClick={onClickSubmit}>SUBMIT</button>
                </div>
            </div>
        </div>
    )
};

export default UserEdit;