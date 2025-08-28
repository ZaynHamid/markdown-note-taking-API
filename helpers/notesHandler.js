const {Notes} = require('./schema');
const  {marked} = require('marked');


const createNote = async (title, content) => {
    try {
        const newNote = await Notes.create({ title, content });
        await newNote.save();
        return newNote;
    } catch (error) {
        return { error: 'Error creating note' };
    }
}

const getNoteById = async (id) => {
    try {
        const note = await Notes.findById(id);
        if (!note) {
            return { error: 'Note not found' };
        }
        return note;
    } catch (error) {
        return { error: 'Error fetching note' };
    }
}

const renderNotes = async (id) => {
    try {
        const notes = await Notes.findById(id);
        if (!notes) return { error: 'Note not found' };

        // Replace escaped newlines with real line breaks
        let markdown = notes.content.replace(/\\n/g, '\n');
        
        if (notes.image_url) {
            markdown += `\n\n![Attached Image](${notes.image_url})`;
        }

        return {
            title: notes.title,
            content: marked(markdown)
        };
    } catch (error) {
        return { error: 'Error fetching notes' };
    }
};

const updateNote = async (id, title, content) => {
    try {
        const updatedNote = await Notes.findByIdAndUpdate(id, { title, content, updated_at: Date.now() }, { new: true });
        if (!updatedNote) {
            return { error: 'Note not found' };
        }
        return updatedNote;
    } catch (error) {
        return { error: 'Error updating note' };
    }
}

const deleteNote = async (id) => {
    try {
        const deletedNote = await Notes.findByIdAndDelete(id);
        if (!deletedNote) {
            return { error: 'Note not found' };
        }
        return { message: 'Note deleted successfully' };
    }
    catch (error) {
        return { error: 'Error deleting note' };
    }
}

const fetchAllNotes = async () => {
    try {
        const notes = await Notes.find({});
        return notes;
    } catch (error) {
        return { error: 'Error fetching notes' };
    }
}


const attachImagePathToNote = async (id, path) => {
    try {
        const note = await Notes.findByIdAndUpdate(id, {image_url: `/uploads/${path}`, updated_at: Date.now()}, {new: true});
       if(!note) {
        return { error: "Note not found"}
       } 
       return note;
    }
    catch(error) {
        return {error: "Error fetching notes"}
    }
} 



module.exports = { createNote, getNoteById, renderNotes, updateNote, deleteNote, fetchAllNotes, attachImagePathToNote };