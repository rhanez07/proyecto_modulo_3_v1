import { Router } from "express";
import NoteController from "../controllers/note.controller.js";
import NoteService from "../../application/use-cases/note.service.js";
import  upload  from "../middlewares/upload.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

//aqui definiremos que base de datos usar para las notas, en este caso MongoDB
import NoteMongoRepository from "../../infrastructure/database/mongo/note.mongo.repository.js";
import NoteMysqlRepository from "../../infrastructure/database/mysql/note.mysql.repository.js";

// inyeccion de dependencias
const noteRepository = new NoteMongoRepository();
//const noteRepository = new NoteMysqlRepository();

const noteService = new NoteService(noteRepository);
const noteController = new NoteController(noteService);

const router = Router();

//definir las rutas para las notas 
//COMENTADO SIN SEGURIDAD
//router.post("/", upload.single('image'), noteController.createNote);
//router.get("/", noteController.getNotesByUserId);

router.post("/",authMiddleware, upload.single('image'), noteController.createNote);
router.get("/", authMiddleware, noteController.getNotesByUserId)


////TAREA AVANCE DE LO VISTO EN CLASES - GETBYID , UPDATE, DELETE
router.put('/:id', (req, res) => noteController.updateNote(req, res));
router.delete('/:id', (req, res) => noteController.deleteNote(req, res));


////TAREA INCORPORACION DE JWT EN LOS METODOS DE DELETE Y UPDATE
router.put("/:id", authMiddleware, (req, res) => noteController.updateNote(req, res) );
router.delete("/:id", authMiddleware, (req, res) =>noteController.deleteNote(req, res));

export default router;