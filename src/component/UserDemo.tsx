import React from 'react'

type userDemoprops = {
    userProfile: {
    id: number;
    name: string;
    email: string;
    age: number;
}[]
}
function UserDemo({userProfile}:userDemoprops) {
  return (
    <div>
         <h1>Array Objects</h1>
         {userProfile.map((userp, index) => {
            return <div>
               <h3>Name: {userp.name}</h3>
               <h3>Email: {userp.email}</h3>
               <h3>Age: {userp.age}</h3>
            </div>
         })}
    </div>
  )
}

export default UserDemo