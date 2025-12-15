import React, { useState } from 'react'

type User = {
    name: string,
    email: string,
    phone: string,
}

function Form2() {

    const [formData, setFormData] = useState<User>({
       name: "",
       email: "",
       phone: ""
    });
    const [userData, setUserData] = useState<User[]>([]);

    const handelChange = (event:React.ChangeEvent<HTMLInputElement>) => {
      const {name, value} = event.target;
      setFormData(prev => ({
        ...prev,
        [name] : value
      }))
    }

    const handelSubmit = (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setUserData(prevUser => [...prevUser, formData])
        //clear data
        setFormData({name: "", email: "", phone: ""})
    }

  return (
    <div>
        <h1>Form2</h1>
        <form onSubmit={handelSubmit}>
             <label htmlFor='name'>
                Name:
                <input type='name'
                name='name'
                id='name'
                placeholder='Name'
                value={formData.name}
                onChange={handelChange}
                />
             </label>
             <label htmlFor='email'>
                Email:
                <input type='email'
                name='email'
                id='email'
                placeholder='Email'
                value={formData.email}
                onChange={handelChange}
                />
             </label>
             <label htmlFor='phone'>
                Phone:
                <input type='tel'
                name='phone'
                id='phone'
                placeholder='Phone'
                value={formData.phone}
                onChange={handelChange}
                />
             </label>

             <button type='submit'>Submit</button>
        </form>

        {userData.length > 0 && (
         <div>
            <h2>Show User Data</h2>
            <ul>
                {userData.map((prevUserData, index) => (
                  <li key={index}>
                    {prevUserData.name}
                    {prevUserData.email}
                    {prevUserData.phone}
                  </li>
                ))}
            </ul>
         </div>
        )}
    </div>
  )
}

export default Form2