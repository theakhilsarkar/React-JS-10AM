import React, { useRef } from "react";
import { signInUser } from "../../../slices/userSlice";

export default function SignIn() {
  const emailRef = useRef("");
  const emailRef = useRef("");
  return (
    <div>
      <h1>Sign In Page</h1>
      <input type="email" />
      <input type="text" />
      <button>Sign In</button>
    </div>
  );
}
