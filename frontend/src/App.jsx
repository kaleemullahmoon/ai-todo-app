// import React, { useState } from 'react'
// import TaskInput from './components/TaskInput'
// import TodoList from './components/TodoList'

// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleParse = async (text) => {
//     setLoading(true);
//     try {
//       const res = await fetch('http://localhost:4000/api/parse', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ text })
//       });
//       const data = await res.json();
//       if (data?.tasks) setTasks(data.tasks);
//       else alert('Parsing failed: ' + (data?.error || JSON.stringify(data)));
//     } catch (err) {
//       alert('Error: ' + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app">
//       <header>
//         <h1>AI-Based To-Do List</h1>
//         <p>Type your tasks below</p>
//       </header>
//       <main>
//         <TaskInput onParse={handleParse} loading={loading} />
//         <TodoList tasks={tasks} />
//       </main>
//       <footer>
//         <p>AI-Based To-Do List By Kaleem (UK)</p>
//       </footer>
//     </div>
//   );
// }


import React, { useState } from 'react';
import TaskInput from './components/TaskInput';
import TodoList from './components/TodoList';

export default function App() {
  const [tasks, setTasks] = useState([]); // Just an array of strings for now
  const [loading, setLoading] = useState(false);

  const handleParse = async (text) => {
    setLoading(true);
    try {
      // CHANGED: Send both the user text and current tasks to backend
      const res = await fetch('http://localhost:4000/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, currentTasks: tasks })
      });

      const data = await res.json();

      // CHANGED: Expect backend to return { add: [...], remove: [...] }
      if (data?.add || data?.remove) {
        setTasks(prevTasks => {
          let updated = [...prevTasks];

          // Add new tasks (avoid duplicates)
          if (Array.isArray(data.add)) {
            data.add.forEach(task => {
              if (!updated.includes(task)) {
                updated.push(task);
              }
            });
          }

          // Remove tasks if they exist
          if (Array.isArray(data.remove)) {
            updated = updated.filter(task => !data.remove.includes(task));
          }

          return updated;
        });
      } else {
        alert('Parsing failed: ' + (data?.error || JSON.stringify(data)));
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>AI-Based To-Do List</h1>
        <p>Type your tasks below (e.g., "Add buy milk" or "Remove milk")</p>
      </header>
      <main>
        <TaskInput onParse={handleParse} loading={loading} />
        <TodoList tasks={tasks} />
      </main>
      <footer>
        <p>AI-Based To-Do List By  <a href="https:kaleemullahmoon.netlify.app">Kaleem</a> </p>
      </footer>
    </div>
  );
}
