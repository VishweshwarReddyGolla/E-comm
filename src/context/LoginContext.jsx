import { createContext, useContext, useState, useEffect } from "react";

const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // const login = (email) => {
  //   const newUser = { email };
  //   setUser(newUser);
  //   localStorage.setItem("user", JSON.stringify(newUser));
  // };

  const login = (name, email) => {
  const newUser = { name, email };
  setUser(newUser);
  localStorage.setItem("user", JSON.stringify(newUser));
};

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <LoginContext.Provider value={{ user, login, logout }}>
      {children}
    </LoginContext.Provider>
  );
};

export const useLogin = () => useContext(LoginContext);
