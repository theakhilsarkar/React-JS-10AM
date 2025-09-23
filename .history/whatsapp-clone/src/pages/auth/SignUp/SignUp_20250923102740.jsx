import React, { useRef } from "react";

export default function SignUp() {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  return (
    <div>
      <h1>Sign Up Page</h1>
      <input type="name" placeholder="Name" ref={name}/>
      <input type="email" placeholder="Email" ref={name}/>
      <input type="password" placeholder="Password" ref={name}/>
      <button>Sign Up</button>
    </div>
  );
}
