import React from "react";
import {useNavigate} from "react-router-dom";
import {useEffect,useState} from "react";
import {decode} from "base-64";
import axios from "axios";

function List(props) {
  const [list, setList] = useState([]);
  const navigate = useNavigate();  // 훅은 최상단에위치
  let email = "";
  let token = "";

  useEffect(() => {
    token = localStorage.getItem("token");  // 토큰 값 가져오기
    // Header, Payload, Signature 이 용어로 기억하기. 토큰 용어임
    console.log("token: ", token);
    if (token) {
      const tokenParts = token.split('.');
      console.log(tokenParts);
      const payload = tokenParts[1];
      console.log(payload);
      const decodedPayload = decode(payload);
      const payloadObj = JSON.parse(decodedPayload);

      email = payloadObj.sub;

      if (email === "") {
        navigate("/");  //이메일이없으면 로그인페이지로 이동
    }
      } else {
        navigate("/");  //토큰이 없으면 로그인페이지로이동
      }
  }, []);

  useEffect(() => {

    console.log("email", email);
    axios.get(`http://localhost:8080/notes/all?email=${email}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    })
        .then((res) => {
          console.log(res.data);
          setList(res.data);
        })
        .catch(error => {
          console.log(error);
        });
  }, []);

  return(
      <div>
        <table className="table table-hover">
          <thead>
          <tr>
            <th>글번호</th>
            <th>제목</th>
            <th>내용</th>
            <th>작성자</th>
          </tr>
          </thead>
          <tbody>
          {list.map((dto) =>
              <tr key={dto.num} onClick={() => {
                navigate(`/read/${dto.num}`);
              }}>
                <td>{dto.num}</td>
                <td>{dto.title}</td>
                <td>{dto.content}</td>
                <td>{dto.writerEmail}</td>
              </tr>
          )}
          </tbody>
          <tfoot>
          <tr colSpan="3">
            <td>
              <button onClick={() =>{navigate('/register')}}>글작성</button>
            </td>
          </tr>
          </tfoot>
        </table>
      </div>
  );
}
export default List;