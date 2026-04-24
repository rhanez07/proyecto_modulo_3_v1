import NoteModel from  "./note.model.js";

export default class NoteMongoRepository { 
    async save(noteEntity) {
        const note = new NoteModel({
            title: noteEntity.title,
            content: noteEntity.content,
            imageUrl: noteEntity.imageUrl,
            isPrivate: noteEntity.isPrivate,
            password: noteEntity.password,
            userId: noteEntity.userId
        });
        const savedNote = await note.save();
        return savedNote.toObject();
    }

    async findByUserId(userId) {
       return await NoteModel.find({ userId });
    }

////TAREA INCORPORACION DE JWT EN LOS METODOS DE DELETE Y UPDATE
    async findById(id) {
const note = await NoteModel.findById(id);
return note ? note.toObject() : null;
}


////TAREA AVANCE DE LO VISTO EN CLASES - GETBYID , UPDATE, DELETE
    async update(id, noteEntity) {
    
    const updatedNote = await NoteModel.findByIdAndUpdate(
      id,
      {
        title: noteEntity.title,
        content: noteEntity.content,
        imageUrl: noteEntity.imageUrl,
        isPrivate: noteEntity.isPrivate,
        password: noteEntity.password,
      },
      { new: true } 
    );

    return updatedNote ? updatedNote.toObject() : null;
  }

  async delete(id) {
    
    const deletedNote = await NoteModel.findByIdAndDelete(id);
    
    return deletedNote ? deletedNote.toObject() : null;
  }
}