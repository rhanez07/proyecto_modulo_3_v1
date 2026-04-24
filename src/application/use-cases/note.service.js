// importante al trabajar con nuestros archivos debemos añadir al final .js requerido para ESM
import NoteEntity from "../../domain/entities/note.entity.js";

export default class NoteService {
    constructor(noteRepository) {
        this.noteRepository = noteRepository;
    }

    async createNote(data) {
        if (!data.title || !data.content) { throw new Error("Title and content are required"); }

        const note = new NoteEntity(data);
        return await this.noteRepository.save(note);
    }

    async getNotesByUserId(userId){
        return await this.noteRepository.findByUserId(userId);
    }


////TAREA AVANCE DE LO VISTO EN CLASES - GETBYID , UPDATE, DELETE
async updateNote(id, noteData) {
    
    return await this.noteRepository.update(id, noteData);
}

async deleteNote(id) {
    return await this.noteRepository.delete(id);
}

////TAREA INCORPORACION DE JWT EN LOS METODOS DE DELETE Y UPDATE
async findById(id) {
return await this.noteRepository.findById(id);
}

}

