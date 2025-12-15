 import React, { useState } from 'react'
 
 type User = {
    name: string,
    email: string,
 }

 function Form() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const[user, setUser] = useState<User[]>([]);

    const handelChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value)
    }

    const handelChangeEmail = (event:React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value)
    }

    const handelFormSubmit = (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const newUser: User = {name, email};
        setUser((prev) => [...prev, newUser])
        console.log(newUser);
        // clear inputs after submit
        setName("")
        setEmail("")
    }
   return (
     <div>
        <h1>Form</h1>
        <form onSubmit={handelFormSubmit}>
            <label htmlFor='name'>
            Name: 
        <input type='text'
        placeholder='Name'
        id='name'
        value={name}
        onChange={handelChangeName} 
        />
        </label>
        <br />
        <label htmlFor='email'>
            Email: 
        <input type='email'
        placeholder='Email'
        id='email'
        value={email}
        onChange={handelChangeEmail} 
        />
        </label>
        <br />
        <button type='submit'>Submit</button>
        </form>

        {user.length > 0 && (
          <div>
            <h2>Show Users</h2>
            <ul>
                {user.map((allUser, index) => (
                    <li key={index}>
                        {allUser.name}<br/>
                        {allUser.email}
                    </li>
                ))}
            </ul>
          </div>
        )
         
        }
     </div>
   )
 }
 
 export default Form