// import React, { useState } from 'react'

// export default function TaskInput({ onParse, loading }) {
//   const [text, setText] = useState('');

//   const examples = [
//     "Tomorrow morning finish the budget report and call Sarah in the afternoon",
//     "Pay rent on 1st of next month and weekly gym every Monday",
//     "Urgent: submit expense claim by Friday 5pm"
//   ];

//   return (
//     <section className="task-input">
//       <textarea
//         placeholder="Type tasks casually..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         rows={4}
//       />
//       <div className="controls">
//         <button onClick={() => onParse(text)} disabled={loading || !text.trim()}>
//           {loading ? 'Parsing…' : 'Submit'}
//         </button>
//         {/* <div className="examples">
//           <small>Examples:</small>
//           {examples.map(e => (
//             <button key={e} className="example" onClick={() => setText(e)}>{e}</button>
//           ))}
//         </div> */}
//       </div>
//     </section>
//   );
// }


import React, { useState } from 'react';

export default function TaskInput({ onParse, loading }) {
  const [text, setText] = useState('');

  return (
    <section className="task-input">
      <textarea
        placeholder="Type tasks casually..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
      />
      <div className="controls">
        <button onClick={() => onParse(text)} disabled={loading || !text.trim()}>
          {loading ? 'Parsing…' : 'Submit'}
        </button>
      </div>
    </section>
  );
}
