const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is mandatory'], trim: true },
    content: { type: String, required: [true, 'Content cannot be empty'] },
    tag: { 
      type: String, 
      enum: ['General', 'Work', 'Personal', 'Ideas'], 
      default: 'General' 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', NoteSchema);