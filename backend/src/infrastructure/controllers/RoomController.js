export class RoomController {
    constructor(roomRepository) {
        this.roomRepository = roomRepository;
    }

    async getRooms(req, res) {
        try {
            const rooms = await this.roomRepository.findAll();
            res.json(rooms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getRoomById(req, res) {
        try {
            const room = await this.roomRepository.findById(req.params.id);
            if (!room) return res.status(404).json({ error: 'Room not found' });
            res.json(room);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
