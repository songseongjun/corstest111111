import React from "react";
import axios from "axios";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAuth} from "./AuthContext";

function Login(props){


  const [loginInfo,setLoginInfo] = useState({email:"",pw:""});

  const navigate = useNavigate();

  const  {token, login, logout} = useAuth();//로그인관련정보를저장하기위한것


  // const [pw,setPw] = useState("");

  const handleChange = (event) => {
    const {name, value} = event.target;
    setLoginInfo((prevInfo) => ({
      ...prevInfo,[name]:value
    }));       //값을 변경시키기위해서만듬
  }
  // Content-Type
  // - text/html
  // - text/plain : String(문자열)
  // -application/json
  // - application/xml
  // -application/x-www-form-urlencoded
  // -multipart/form-data

  const handleSubmit = (event) => {
    event.preventDefault();
    // axios.get(`http://localhost:8080/api/login?email=${loginInfo.email}&pw=${loginInfo.pw}`, )
    axios.post(`http://localhost:8080/api/login`,loginInfo,{
      headers:{
        'Content-Type':'application/x-www-form-urlencoded'
      }
    })
        .then((res) => {
          console.log("받은데이터:",res.data);
          login(res.data);
          navigate('/list');
        })
        .catch((error) => {
          console.log("error",error)
        })
  }

  return(
      <div>
        <form onSubmit={handleSubmit}>
          <p>
            <input type="text" value={loginInfo.id} name="email"
            onChange={handleChange}
            />
          </p>
          <p>
            <input type="password" value={loginInfo.pw} name="pw"
            onChange={handleChange}
            />
          </p>
          <p>
            <button type="submit">로그인</button>
          </p>


        </form>
      </div>
  )
}

export default Login;