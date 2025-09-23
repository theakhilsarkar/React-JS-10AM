import React, { useRef } from "react";

export default function SignUp() {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  return (
    <div>
      <h1>Sign Up Page</h1>
      <input type="name" placeholder="Name" ref={}/>
      <input type="email" placeholder="Email" ref={}/>
      <input type="password" placeholder="Password" ref={}/>
      <button>Sign Up</button>
    </div>
  );
}
