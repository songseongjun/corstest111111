// 1. Context를 생성
// 2. Context.Provider에서 사용하는 변수, 함수구현
// 3. 하위 컴포넌트에서 쉽게 사용할 수 있도록 커스텀 hook 구현

import React, {createContext, useContext, useState} from "react";
import {getKeyEventProps} from "@testing-library/user-event/dist/keyboard/getEventProps";

// 1. Context 생성
export const AuthContext = createContext();

// 2. 로그인 했을 때 token저장, 로그아웃 했을 때 token 삭제, token 저장변수
// const AuthProvider(props) {
//   const {children} = props;
// }
// const AuthProvider = (props) => {
//   const {children} = props;
// }
// const Authprovider = ({children}) => {
//
// } // 3개 다 같은 코드

export function AuthProvider(props) {
  const {children} = props;
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
    // sesstionStorage는 브라우저 꺼지면 날라감. localStorage는 남아있음
  }

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token')
  }

  return(
      <AuthContext.Provider value={{token, login, logout}}>
        {children}
      </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// <AuthContext.Provider value={{token, login, logout}}
// <App />
// </AuthContext.Provider>