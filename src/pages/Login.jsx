


// import { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useLogin } from "../context/LoginContext";
// import "./Login.css";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useLogin();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Get the path the user tried to visit before being redirected
//   const from = location.state?.from?.pathname || "/";

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (email && password) {
//       // Use context login (it also updates localStorage)
//       login(email);

//       alert("Login successful ✅");
//       navigate(from, { replace: true }); // Go back to previous page
//     } else {
//       alert("Please enter email and password ❌");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className="login-card" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit">Login</button>
//         <p className="register-link">
//           Don't have an account? <a href="#">Register</a>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../context/LoginContext";
import "./Login.css";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useLogin();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && email && password) {
      login(name, email); // pass both name & email to context
      alert("Login successful ✅");
      navigate("/");
    } else {
      alert("Please fill all fields ❌");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        <p className="register-link">
          Don't have an account? <a href="#">Register</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
