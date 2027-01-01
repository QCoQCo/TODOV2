import { useEffect, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { DataContext } from "../../data";
import UserAdd from "./UserAdd";
import './form-inner.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const UserSet = ({ title }) => {
    useEffect(() => {
        // window.location.reload();
        title('USER MOD');
    });
    const { userData } = useContext(DataContext);
    const [isAdd, setIsAdd] = useState(false);
    // const[user,setUser]=useState('');

    const AddComp = () => {
        setIsAdd(!isAdd);
    };

    // 요청이 끝난 뒤에 새로고침해야 요청이 취소되지 않음
    const requestAndReload = async (method, body) => {
        try {
            const res = await fetch(`${API_URL}/users`, {
                method,
                headers: { 'Content-Type': 'application/json;charset=utf-8' },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            window.location.reload();
        } catch (error) {
            console.error('요청 실패', error);
            alert(error.message || '요청에 실패했습니다.');
        }
    };

    const onDelete = (id) => {
        requestAndReload('DELETE', { id });
    };

    const onSubmit = (data) => {
        requestAndReload('POST', data);
    };


    //다이어리를 참고 params
    //

    return (
        <div className="UserSet">
            <div className="wrapper">
                <div className="userList">
                    <ul>
                        {userData.map(data =>
                            <li key={data.id}>
                                <div className="user-info">
                                    <div className="userId">
                                        <p>아이디 </p>
                                        <p>{data.userId}</p>
                                    </div>
                                    <div className="nickname">
                                        <p>닉네임</p>
                                        <p>{data.nickname}</p>
                                    </div>
                                    <div className="realname">
                                        <p>이름</p>
                                        <p>{data.username}</p>
                                    </div>
                                </div>

                                <div className="main-btn">
                                    <Link to={`/db/user-edit/${data.userId}`}>UPDATE</Link>
                                    <button onClick={() => onDelete(data.id)}>DELETE</button>
                                    <Link to={`/db/task-set/${data.userId}`}>TASK MOD</Link>
                                </div>
                            </li>
                        )}
                    </ul>
                </div>
                <p className="add-btn">
                    <button onClick={AddComp}>ADD USER</button>
                </p>
                {isAdd && <UserAdd onSubmit={onSubmit} />}
            </div>
        </div>
    )
};

export default UserSet;