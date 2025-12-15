import React, { useState } from 'react'

type User = {
  id: number,
  name: string,
}

function Multipledata() {

  const [users, setUsers] = useState<User[]>([]);

  const handleAddUser = () => {
    const newUser: User = {
      id: users.length + 1,
      name: `User ${users.length + 1}`,
    };

    setUsers(prevUsers => [...prevUsers, newUser]);
  };

  return (
    <div>
      <h1>Multiple Users Add</h1>

      <button onClick={handleAddUser}>Add User</button>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Multipledata;
