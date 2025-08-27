import './App.css';
import Login from "./cors/Login";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Read from "./cors/Read";
import List from "./cors/List";
import Logout from "./cors/Logout";
import Register from "./cors/Register";



function App() {
  return (
    <div>
      <BrowserRouter>
          <Logout/>
        <Routes>
          <Route index element={<Login/>}/>
          <Route path="list" element={<List/>}/>
          <Route path="read/:num" element={<Read/>}/>
          <Route path="register" element={<Register/>}/>
          <Route path="modify/:num" element={<Register/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
