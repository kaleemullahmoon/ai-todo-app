// import React from 'react'

// export default function TodoList({ tasks }) {
//   if (!tasks || tasks.length === 0) return <div className="empty">No tasks parsed yet.</div>;
//   return (
//     <section className="todo-list">
//       <h2>Parsed Tasks</h2>
//       <ul>
//         {tasks.map((t, i) => (
//           <li key={i} className="task">
//             <div className="left">
//               <strong>{t.title}</strong>
//               <div className="meta">{t.date || 'No date'} {t.time ? `@ ${t.time}` : ''}</div>
//               {t.recurring ? <div className="recurring">Repeats: {t.recurring}</div> : null}
//             </div>
//             <div className="right">
//               <div className="priority">{t.priority}</div>
//               {t.tags && t.tags.length ? <div className="tags">{t.tags.join(', ')}</div> : null}
//               {t.notes ? <div className="notes">{t.notes}</div> : null}
//             </div>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }


import React from 'react';

export default function TodoList({ tasks }) {
  if (!tasks || tasks.length === 0) return <div className="empty">No tasks yet in the list</div>;

  return (
    <section className="todo-list">
      <h2>Current Tasks</h2>
      <ol>
        {tasks.map((task, i) => (
          <li key={i} className="task">
            {task}
          </li>
        ))}
      </ol>
    </section>
  );
}
