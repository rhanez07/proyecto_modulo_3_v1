export default class NoteController {
    constructor(noteService) {
        this.noteService = noteService;
    }
    createNote = async (req, res) => {
        const data = req.body;
        if (req.file) data.imageUrl = '/uploads/' + req.file.filename;
        //data.userId = 'user_123';  //TODO:  LUEGO OBTENER EL USUARIO DE LA SESION O TOKEN
        data.userId = req.user.id; ////TAREA INCORPORACION DE JWT EN LOS METODOS DE DELETE Y UPDATE
        try {
            const note = await this.noteService.createNote(data);
            res.status(201).json(note); // 201 Created
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    getNotesByUserId = async (req, res) => {
        const userId = 'user_123';
        try {
            const notes = await this.noteService.getNotesByUserId(userId);
            res.status(200).json(notes); // 200 OK
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
////TAREA AVANCE DE LO VISTO EN CLASES - GETBYID , UPDATE, DELETE
    
async updateNote(req, res) {
    try {
        const { id } = req.params;
        const noteData = req.body;
        const updatedNote = await this.noteService.updateNote(id, noteData);
        
        if (!updatedNote) {
            return res.status(404).json({ message: "Nota no encontrada" });
        }
        
        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async deleteNote(req, res) {
    try {
        const { id } = req.params;
        const deleted = await this.noteService.deleteNote(id);
        
        if (!deleted) {
            return res.status(404).json({ message: "Nota no encontrada" });
        }
        
        res.status(200).json({ message: "Nota eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


////TAREA INCORPORACION DE JWT EN LOS METODOS DE DELETE Y UPDATE
getNotesByUserId = async (req, res) => {
const userId = req.user.id;
try {
const notes = await this.noteService.getNotesByUserId(userId);
res.status(200).json(notes);
} catch (error) {
res.status(404).json({ error: error.message });
}
};

async updateNote(req, res) {
try {
const { id } = req.params;
const userId = req.user.id;
const noteData = req.body;
const note = await this.noteService.findById(id);
if (!note) {
return res.status(404).json({ message: "Nota no encontrada" });
}
if (note.userId.toString() !== userId.toString()) {
return res.status(403).json({ message: "No autorizado" });
}
const updatedNote = await this.noteService.updateNote(id, noteData);
if (!updatedNote) {
return res.status(404).json({ message: "Nota no encontrada" });
}
res.status(200).json(updatedNote);
} catch (error) {
res.status(500).json({ error: error.message });
}
}

async deleteNote(req, res) {
try {
const { id } = req.params;
const userId = req.user.id;
const note = await this.noteService.findById(id);
if (!note) {
return res.status(404).json({ message: "Nota no encontrada" });
}
if (note.userId.toString() !== userId.toString()) {
return res.status(403).json({ message: "No autorizado" });
}
await this.noteService.deleteNote(id);
res.status(200).json({ message: "Nota eliminada correctamente" });
} catch (error) {
res.status(500).json({ error: error.message });
}
}

}