import React, { useState } from 'react'

type User = {
 id: number,
 name: string,
}

function HookType() {
  const [user, setUser] = useState<User>({} as User);

  const handelAdduser = () => {
    setUser({id: 1, name: "Amrita Manna"});
  }
  return (
    <div>
        <h1>useState Hook Type</h1>
        <button onClick={handelAdduser}>Add User</button>
        <h3>{user.name} </h3>
    </div>
  )
}

export default HookType