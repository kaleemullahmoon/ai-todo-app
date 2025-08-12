// // backend/server.js
// require('dotenv').config();
// const express = require('express');
// const axios = require('axios');
// const cors = require('cors');
// const app = express();
// const PORT = process.env.PORT || 4000;

// app.use(cors());
// app.use(express.json());

// app.get('/', (req, res) => res.send('AI ToDo backend is running good.'));

// app.post('/api/parse', async (req, res) => {
//   try {
//     const { text } = req.body;
//     if (!text) return res.status(400).json({ error: 'No text provided' });

//     const GROQ_KEY = process.env.GROQ_API_KEY;
//     if (!GROQ_KEY) return res.status(500).json({ error: 'GROQ_API_KEY not set in .env' });

//     const today = new Date().toISOString().split('T')[0];
//     const systemPrompt = `You are a precise JSON-only task parser. 
//     Convert casual todo text into a JSON object: { "tasks": [ ... ] }.
//     Each task must have: title, date (YYYY-MM-DD or null), time (HH:MM or null), 
//     priority (Low/Medium/High), tags (array), notes (string), recurring (string or null).
//     Resolve relative dates relative to ${today}.
//     Return ONLY valid JSON — no explanations.`;

//     const userPrompt = `Text to parse:\n\n${text}`;

//     const r = await axios.post(
//       'https://api.groq.com/openai/v1/chat/completions',
//       {
//         model: 'llama3-70b-8192',
//         messages: [
//           { role: 'system', content: systemPrompt },
//           { role: 'user', content: userPrompt }
//         ],
//         temperature: 0,
//         max_tokens: 700
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${GROQ_KEY}`,
//           'Content-Type': 'application/json'
//         },
//         timeout: 20000
//       }
//     );

//     const assistantText = r.data?.choices?.[0]?.message?.content;

//     try {
//       const parsed = JSON.parse(assistantText);
//       return res.json(parsed);
//     } catch {
//       return res.status(500).json({ error: 'Failed to parse JSON from model', raw: assistantText });
//     }
//   } catch (error) {
//     console.error(error?.response?.data || error.message);
//     return res.status(500).json({ error: 'Failed to parse tasks', details: error?.message });
//   }
// });

// app.listen(PORT, () => console.log(`AI ToDo backend running on http://localhost:${PORT}`));

// backend/server.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Test route to confirm backend is running
app.get('/', (req, res) => res.send('AI ToDo backend is running good.'));

/**
 * POST /api/parse
 * Updated to:
 *  1. Accept both `text` (user input) and `currentTasks` (existing list).
 *  2. Ask AI to return JSON with two arrays:
 *      - "add": tasks to be added
 *      - "remove": tasks to be removed (must exist in current list)
 */
app.post('/api/parse', async (req, res) => {
  try {
    // CHANGED: Now also reading `currentTasks` from request body
    const { text, currentTasks } = req.body;
    if (!text) return res.status(400).json({ error: 'No text provided' });

    const GROQ_KEY = process.env.GROQ_API_KEY;
    if (!GROQ_KEY) return res.status(500).json({ error: 'GROQ_API_KEY not set in .env' });

    // CHANGED: Updated system prompt to handle both adding & removing tasks
    const systemPrompt = `
You are a to-do list assistant.

You will receive:
- A list of current tasks.
- A user request in natural language.

Rules:
1. If the user is adding tasks, extract them into the "add" array (plain text titles only).
2. If the user is removing tasks, find the closest matching title from the current list and put it in the "remove" array.
3. If nothing matches exactly, leave "remove" empty.
4. Return ONLY valid JSON — no explanations.

Example output:
{
  "add": ["Buy milk", "Clean the house"],
  "remove": ["Call John"]
}
`;

    // CHANGED: Pass currentTasks to AI so it knows what can be removed
    const userPrompt = `Current tasks: ${JSON.stringify(currentTasks || [])}
User says: ${text}`;

    // API call to Groq
    const r = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama3-70b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0,
        max_tokens: 300
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 20000
      }
    );

    const assistantText = r.data?.choices?.[0]?.message?.content;

    try {
      // CHANGED: Parsing expected new format { add: [...], remove: [...] }
      const parsed = JSON.parse(assistantText);
      return res.json(parsed);
    } catch {
      return res.status(500).json({ error: 'Failed to parse JSON from model', raw: assistantText });
    }
  } catch (error) {
    console.error(error?.response?.data || error.message);
    return res.status(500).json({ error: 'Failed to process request', details: error?.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`AI ToDo backend running on http://localhost:${PORT}`));
