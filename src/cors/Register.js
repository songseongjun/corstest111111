import React, {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom"
import axios from "axios";
import {decode} from "base-64";
import {useAuth} from "./AuthContext";

function Register(){
  const {token} = useAuth();
  const {num} = useParams();
  const [form,setForm] = useState({
    title:'',content:'',writerEmail:'', num: num
  });
  useEffect(() => {
    if (!num) return;

     axios.get(`http://localhost:8080/notes/${num}`,{
       headers:{
         'Authorization': `Bearer ${token}`,
       }
     })
         .then(resp => {
           setForm({...resp.data})
           console.log(form)
         })
  }, [num])



  const navigate = useNavigate();
  let email="";



      // WriterEmail을 토큰에서 가져오기
  useEffect(() => {
    if (token) {
      const tokenParts = token.split('.');
      console.log(tokenParts);
      const payload = tokenParts[1];
      console.log(payload);
      const decodedPayload = decode(payload);
      const payloadObj = JSON.parse(decodedPayload);
      const email = payloadObj.sub;
      console.log(email);

      if (!email) {
        navigate("/");  //이메일이없으면 로그인페이지로 이동
      } else {
        const newData = {
          title:form.title, content:form.content,writerEmail:email
        }
        // setForm(newData);
        setForm((prevForm) => {
          return{...prevForm,"writerEmail": email};
        });
      }
    }
    else {
      navigate("/");  //토큰이 없으면 로그인페이지로이동
    }
  }, []);


  function handleChange(e) {
    setForm({...form, [e.target.name]:e.target.value})
  }

  const handleSubmit = (event) => {
    event.preventDefault();//리액트에서는
    if (!form.title.trim() || !form.content.trim())return;

    console.log('title: ', form.title);
    console.log('content: ', form.content);
// 데이터가있는지 검사
    if(num){
      axios.put(`http://localhost:8080/notes/${num}`, form, {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      })
          .then(_ => {
            alert("수정 완료");
            setForm(
                {
                  title:'',content:'',writerEmail:'', num: null
                }
            )
            navigate("/list");
          })
          .catch(err => console.log(err))
    }
    else {
      axios.post('http://localhost:8080/notes/', form, {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      })
          .then((res) => {
            console.log("받은데이터: ", res.data);
            navigate('/list');
          })
          .catch((error) => {
            console.log('error', error);
          })
    }
  };


  return(
     <div>
       <form onSubmit={handleSubmit}>
         <p><input name="title" value={form.title} onChange={handleChange}/></p>
         <p><textarea name="content" value={form.content} onChange={handleChange}/></p>
         <p><input name="writerEmail" value={form.writerEmail}readOnly/></p>
          <p><button>저장</button></p>
       </form>
     </div>
  );
}


export default Register;