import React from 'react';

import './App.css';
import User, { NewUser } from './component/User';
import UserDemo from './component/UserDemo';
import UnionData from './component/UnionData';
import Post from './component/Post';
import Style from './component/Style';
import HookType from './component/HookType';
import Multipledata from './component/Multipledata';
import Event from './component/Event';
import Form from './component/Form';
import Form2 from './component/Form2';
import UseReducer from './component/UseReducer';
//Built-in type: string, number, boolean, void, null
//user-defined type: Object, Array, enum, union, any, custom type

//object
const user1 = {
  name: "Tutun",
  age: 2,
  isRegistered: true,
  languages: ["Hindi", "English", "Bengali", "Telgu"]
}

const users = [
  {
    id: 1,
    name: "Tojo",
    email: "tojo2025@gmail.com",
    age: 4
  },
  {
    id: 2,
    name: "Dhupu",
    email: "dhupu2026@gmail.com",
    age: 1
  }
]

const myStyle = {
  color: "Red",
  fontSize: "30px"
}
function App() {
  return (
    <div className="App">
      <h1>User Management</h1>
      <User name="Amrita" age={32} isRegister = {false} lang={["Eng", "Hindi",  "Beng"]}/>
      {/* <User name="Debdutta" age={39} isRegister = {true}/> */}
      <NewUser user={user1} />
      <UserDemo userProfile = {users} />
      <h1>Union</h1>
      <UnionData status="success"/>
      <h1>Children Props</h1>
      <button>Click Me!</button>
      <Post />
      <Style cssprops = {myStyle}/>
      <HookType />
      <Multipledata />
      <Event />
      <Form />
      <Form2 />
      <UseReducer />
    </div>
  );
}

export default App;
