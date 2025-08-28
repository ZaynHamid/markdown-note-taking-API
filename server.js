const express = require('express');
const {
    createNote,
    getNoteById,
    renderNotes,
    updateNote,
    deleteNote,
    fetchAllNotes, 
    attachImagePathToNote
} = require('./helpers/notesHandler');
const  {upload} = require("./helpers/multerConfig")

const app = express();
app.use('/uploads', express.static('uploads'));


app.use(express.json());

app.post('/notes', async (req, res) => {
    let { title, content } = req.body;

    title = title?.trim();
    content = content?.trim();

    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
    }

    try {
        const newNote = await createNote(title, content);
        res.status(201).json({ id: newNote._id });
    } catch (error) {
        res.status(500).json({ error: 'Error creating note!' });
    }
});

app.get('/notes/:id', async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID is required!" });

    try {
        const note = await getNoteById(id);
        if (note.error) return res.status(404).json({ error: note.error });
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching note' });
    }
});

app.get('/notes/rendered/:id', async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID is required!" });

    try {
        const renderedNote = await renderNotes(id);
        if (renderedNote.error) return res.status(404).json({ error: renderedNote.error });
           res.type('html').send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${renderedNote.title}</title>
            </head>
            <body>
                ${renderedNote.content}
            </body>
            </html>
        `);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching rendered note' });
    }
});

app.put('/notes/update/:id', async (req, res) => {
    const { id } = req.params;
    let { title, content } = req.body;

    title = title?.trim();
    content = content?.trim();

    if (!id || !title || !content) {
        return res.status(400).json({ error: "ID, title, and content are required!" });
    }

    try {
        
        const updatedNote = await updateNote(id, title, content);
        if (updatedNote.error) return res.status(404).json({ error: updatedNote.error });
        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ error: 'Error updating note' });
    }
});

app.delete('/notes/:id', async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID is required!" });

    try {
        const result = await deleteNote(id);
        if (result.error) return res.status(404).json({ error: result.error });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Error deleting note' });
    }
});

app.get('/notes', async (req, res) => {
    try {
        const notes = await fetchAllNotes();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching notes' });
    }
});

app.post('/upload/:id', upload.single('image'), async (req, res) => {
    const {id} = req.params;
    if (!req.file) {
        return res.status(400).json({ error: 'Image file is required' });
    }
    
    const path = req.file.filename;
    const notes  = await attachImagePathToNote(id, path)


    res.status(200).json({
        notes,
        message: 'Image uploaded successfully',
        path: `/uploads/${path}`
    });
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
