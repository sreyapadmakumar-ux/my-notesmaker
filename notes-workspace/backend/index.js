const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware configuration
app.use(cors());
app.use(express.json());

// 🔌 Connect straight to your local MongoDB service engine
mongoose.connect('mongodb://127.0.0.1:27017/notesDB')
  .then(() => console.log('📡 MongoDB Connected: 127.0.0.1'))
  .catch(err => console.error('❌ Connection Failure:', err));

// Database Schema Blueprint
const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Note = mongoose.model('Note', NoteSchema);

// ⚡ API DATA ROUTING ROUTES
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notes', async (req, res) => {
  try {
    const newNote = new Note({ title: req.body.title, content: req.body.content });
    const savedNote = await newNote.save();
    res.json(savedNote);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/notes/:id', async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));