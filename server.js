const express = require('express');
const app = express();
app.use(express.json()); // to handle JSON body

const PORT = 3000;

let notes = [
  { id: 1, title: "Learn API Basics", content: "Understand GET and POST requests" },
  { id: 2, title: "Practice with Express", content: "Create small projects" }
];

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  note ? res.json(note) : res.status(404).json({ message: "Note not found" });
});

app.post('/api/notes', (req, res) => {
  const newNote = {
    id: notes.length + 1,
    title: req.body.title,
    content: req.body.content
  };
  notes.push(newNote);
  res.status(201).json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ message: "Note not found" });

  note.title = req.body.title;
  note.content = req.body.content;
  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  notes = notes.filter(n => n.id !== parseInt(req.params.id));
  res.json({ message: "Note deleted successfully" });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
