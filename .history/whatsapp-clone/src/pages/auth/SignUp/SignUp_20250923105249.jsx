import React, { useRef } from "react";
import { addUser } from '../../../slices/userSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function SignUp() {
  const { currentUser, users } = useSelector(state => state.users);
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const dispatch = useDispatch();

  const handleSignUp = () => {
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    dispatch(addUser({ name, email, password }));
    console.log(currentUser);
    console.log(currentUser);
  }

  return (
    <div>
      <h1>Sign Up Page</h1>
      <input type="name" placeholder="Name" ref={nameRef} />
      <input type="email" placeholder="Email" ref={emailRef} />
      <input type="password" placeholder="Password" ref={passwordRef} />
      <button onClick={handleSignUp}>Sign Up</button>
    </div>
  );
}
