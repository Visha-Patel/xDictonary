import logo from './logo.svg';
import './App.css';
import { useState } from 'react';




const dictionary=[

    { word: "React", meaning: "A JavaScript library for building user interfaces." },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." }

]


function App() {
  const [Input,setinput]=useState("");
  const [define,setDefine]=useState('');

  const handelsearch=()=>{
    const toLowerCaseinp=Input.toLowerCase();
    const result=dictionary.find((item)=>item.word.toLowerCase()===toLowerCaseinp);
    result?setDefine(result.meaning):setDefine('word not found in the dictionary');
    
  }
  return (
    <>
      <input type='text' value={Input} onChange={(e)=>setinput(e.target.value)} placeholder='Search a word'></input>

      <button onClick={handelsearch}>Search</button>

      <div>{define}</div>
    </>
  );
}

export default App;
