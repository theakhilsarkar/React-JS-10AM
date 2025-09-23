import React from "react";
import { useDispatch, useSelector } from 'react-redux'
imp

export default function Home() {
  const dispatch = useDispatch();

  const handleFetchUsers = () => { 
    dispatch()
  }
  return (
    <div>
      <h1>Home Page</h1>
    </div>
  );
}
