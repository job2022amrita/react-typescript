import React, { useState } from 'react'

function Event() {
    const [userName, SetuserName] = useState("");
    const handeluserNamechange = (event: React.ChangeEvent<HTMLInputElement>) => {
        SetuserName(event.target.value)
    }
    const handelClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        console.log(userName)
    }
  return (
    <div>
        <h1>Event</h1>
        <input type='text' placeholder='Enter User Name' value={userName} onChange={handeluserNamechange}/>
        <button onClick={handelClick}>Show Name</button>
        <h3>My name is {userName}</h3>
    </div>
  )
}

export default Event