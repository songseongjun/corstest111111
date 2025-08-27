import React from "react";
import {useState,useEffect} from "react";
import axios from "axios";
import {useNavigate, useParams} from "react-router-dom";
import {useAuth} from "./AuthContext";


function Read(props) {
  const [noteDTO, setNoteDTO] = useState({
    num: "",
    title: "",
    content: ""
  });

  const navigate = useNavigate();
  const {token} = useAuth();
  const {num} = useParams();
  console.log(num)
  useEffect(() => {
    // // 여기까지가 데이터 받아오는 과정


    // 세션에 저장된 토큰 값 가져오기
    axios.get(`http://localhost:8080/notes/${num}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    })
        .then((res) => {
          console.log(res.data);
          setNoteDTO(res.data);
        })
        .catch(error => {
          console.log(error);
        })
  }, []);

  function handleDelete(e){
    e.preventDefault();
    axios.delete(`http://localhost:8080/notes/${num}`,{
      headers:{
        'Authorization': `Bearer ${token}`,
      }
    })
        .then(resp => {
          alert("삭제완료");
          navigate(`/list/`)
        })
        .catch(error => {
          console.log(error);
        })
  }


  return(
      <div>
        <p>num: {noteDTO.num}</p>
        <p>title: {noteDTO.title}</p>
        <p>content: {noteDTO.content}</p>
        <button onClick={() => navigate("/list/")}>목록</button>
        <button onClick={() => navigate(`/modify/${num}`)}>수정</button>
        <button onClick={handleDelete} >삭제</button>
      </div>
  );
}
export default Read;