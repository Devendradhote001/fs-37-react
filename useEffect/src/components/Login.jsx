import React, { useEffect } from "react";

const Login = () => {
  console.log("login rendering..");

  let count = 0;

  useEffect(() => {
    let timer = setInterval(() => {
      console.log(count++);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h1>Login page</h1>
    </div>
  );
};

export default Login;
