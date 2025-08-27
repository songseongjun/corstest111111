import React from "react";
import axios from "axios";
import {useState,useEffect} from "react";

function Cors(props){

  const [data,setData] = useState();

  const handleClick = () => {
    axios.get("http://localhost:8080/notes/2")
        .then(res => {

        })
        .catch((error) => {

        })
  }

  return(
      <div>
        <button onClick={handleClick}>CORS확인</button>
        <p>{data}</p>
      </div>
  );
}
