<<<<<<< HEAD
import {useState} from 'react';

const TODOFunction = () => {
  const [tasks,setTasks] = useState([]);
  const [taskInput,setTaskInput] = useState('');

  const addTask = () =>{
    if(taskInput.trim()!==''){
      setTasks([...tasks, {text:taskInput,completed:false}]);
      setTaskInput('');
    }
  };
  const toggleTask=(index)=>{
    const updatedTasks=[...tasks];
    updatedTasks[index].completed=!updatedTasks[index].completed;
    setTasks(updatedTasks);
  };
  const deleteTask=(index)=>{
    const updatedTasks=tasks.filter((_,i)=>i!==index);
    setTasks(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h1>React To-Do List</h1>

      <div>
        <input type="text" 
        value={taskInput}
        onChange={(e)=>setTaskInput(e.target.value)}
        placeholder="Enter a task..."
        style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>Add Task</button>
      </div>

      <ul style={styles.list}>
        {tasks.map((task,index)=>(
          <li key={index} style={task.completed ? styles.completedTask:styles.pendingTask}>
            <span onClick={()=>toggleTask(index)} style={{cursor:'pointer'}}>
              {index+1}.{task.completed ? '✔️':'❌'}{task.text}
            </span>
            <button onClick={()=>deleteTask(index)} style={styles.deleteButton}>🗑️</button>
          </li>
        ))}
      </ul>
=======
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // Increase Counter
  const increase = () => setCount(count + step);

  // Decrease Counter (Prevent below 0)
  const decrease = () => setCount(count - step >= 0 ? count - step : 0);

  // Reset Counter
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Counter Application</h1>
      <h2>Counter Value: {count}</h2>

      {/* Step Input */}
      <div>
        <label>Step Value: </label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={styles.input}
        />
      </div>

      <div>
        <button onClick={increase} style={styles.button}>Increase</button>
        <button onClick={decrease} style={styles.button}>Decrease</button>
        <button onClick={reset} style={styles.resetButton}>Reset</button>
      </div>
>>>>>>> a223d244b446e65b01eb4005f4ed48fd6ab1c577
    </div>
  );
};

<<<<<<< HEAD
const styles={
  container:{
    textAlign:'center',
    fontFamily:'Arial,sans-serif',
    marginTop: '50px',
  },
  input: {
    padding: '10px',
    fontSize:'16px',
    width: '250px',
  },
  addButton: {
    marginLeft:'10px',
    padding: '10px',
    fontSize:'16px',
    cursor:'pointer',
  },
  list:{
    listStyleType:'none',
    padding:0,
    marginTop:'20px',
  },
  pendingTask:{
    padding:'10px',
    fontSize:'18px',
    borderBottom:'1px solid #ddd',
    display:'flex',
    justifyContent:'space-between',
    alignItems:'center',
  },
  completedTask:{
    padding:'10px',
    fontSize:'18px',
    textDecoration:'line-through',
    color:'grey',
    borderBottom:'1px solid #ddd',
    display:'flex',
    justifyContent:'space-between',
    alignItems:'center',
  },
  deleteButton:{
    background:'none',
    border:'none',
    fontSize:'18px',
    cursor:'pointer',
  },
};

export default TODOFunction;
=======
// Inline Styles
const styles = {
  container: {textAlign: 'center',fontFamily: 'Arial, sans-serif',marginTop: '50px',
  },
  button: {margin: '10px',padding: '10px 20px',fontSize: '16px',cursor: 'pointer',  },
  resetButton: {margin: '10px',padding: '10px 20px',fontSize: '16px',cursor: 'pointer',backgroundColor: 'red',
    color: 'white',
  },
  input: {marginLeft: '10px',padding: '5px',fontSize: '16px', },
};

export default App;
>>>>>>> a223d244b446e65b01eb4005f4ed48fd6ab1c577
