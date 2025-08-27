import React, { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [value,setValue] = useState();
  const navigate = useNavigate();

  const handleJoinRoom = useCallback(() => {
    navigate(`/room/${value}`)
  },[navigate, value])
  
  return (
    <>
    <input value={value} onChange={(e)=>setValue(e.target.value)} type='text' placeholder='Enter Your Room Code'/>
    <button onClick={handleJoinRoom}>Join</button>
    </>
  )
}

export default HomePage;