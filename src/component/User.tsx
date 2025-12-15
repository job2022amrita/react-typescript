import React from 'react'
type userProps = {
  name: string, 
  age: number, 
  isRegister: boolean,
  lang: string[]  
}
//Object Type
type user1Props = {
    user: {
    name: string;
    age: number;
    isRegistered: boolean;
    languages: string[];
}
}
//function User(props: {name: string, age: number, isRegister: boolean}) {
//destrucuring
function User({name, age, isRegister, lang}:userProps) {
  return (
    <div style={{ border:"1px solid #000", margin: "20px"}}>
        {/* <h3>My name is {props.name}, age is {props.age}</h3> */}
        <h3>My name is {name}, age is {age}</h3>
        {isRegister ? <p>User is Registered</p> : <p>User is not registered</p>}
        <h3>Speaks: 
            {lang.map((language, index) => {
                return <span key={index}> {language}</span>
            })}
        </h3>
    </div>
  )
}

export function NewUser({user}:user1Props){
    return (
       <div>
            <h3>My name is {user.name} and age is {user.age}</h3>
            {user.isRegistered ? <p>User registered</p> : <p>User not registered</p>}
            <h4>Speaks in: 
                {user.languages.map((spklang, i) => {
                    return <span key={i}> {spklang}</span>
                })}
            </h4>
       </div>
    )
}

export default User