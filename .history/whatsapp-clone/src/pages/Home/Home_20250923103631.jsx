import React from "react";
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../../slices/userSlice'

export default function Home() {
  const dispatch = useDispatch();

  const handleFetchUsers = () => {
    dispatch(fetchUsers())
  }
  return (
    <div>
      <h1>Home Page</h1>
    </div>
  );
}
