import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MemoryRoomRepository } from './repositories/MemoryRoomRepository.js';
import { RoomController } from './controllers/RoomController.js';
import { MemoryDishRepository } from './repositories/MemoryDishRepository.js';
import { DishController } from './controllers/DishController.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dependencies
const roomRepo = new MemoryRoomRepository();
const roomController = new RoomController(roomRepo);
const dishRepo = new MemoryDishRepository();
const dishController = new DishController(dishRepo);

// Routes
const router = express.Router();
router.get('/rooms', (req, res) => roomController.getRooms(req, res));
router.get('/rooms/:id', (req, res) => roomController.getRoomById(req, res));
router.get('/dishes', (req, res) => dishController.getDishes(req, res));

app.use('/api', router);

app.get('/', (req, res) => {
    res.send('Hotel Playa API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
