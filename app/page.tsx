'use client' ;

import { useState } from "react"

export default function Home(){

  const [ task, setTask] = useState("");
  const[listofTask, setListoftask] = useState<string[]>([]);

  function addTask(){
    setListoftask( prev => [...prev, task]);
    console.log(listofTask);
  }
  return(
  <div>
   <header>
      <h1>student registration</h1>
    </header>
    <body>
      <h2>list of name</h2>
      <input type="text"
      value={task}
      onChange={(e) => setTask (e.target.value)}
      />
      
      <button onClick={() => addTask()}>register</button>
      <ul>
        {listofTask.map((task,index)=>(
          <li key={index}>{task}</li>
        ))}
    
      </ul>
    </body>
  </div>
  
      );
      }