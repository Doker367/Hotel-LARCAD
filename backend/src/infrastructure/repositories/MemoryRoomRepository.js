import { Room } from '../../domain/Room.js';

export class MemoryRoomRepository {
    constructor() {
        this.rooms = [
            new Room(1, 'Ocean Suite', 'Suite de lujo con vista frontal al mar, jacuzzi y terraza privada.', 450, 2, ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'], ['Wifi', 'Jacuzzi', 'Terraza', 'Desayuno']),
            new Room(2, 'Garden Villa', 'Villa privada rodeada de jardines tropicales, ideal para familias.', 350, 4, ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80'], ['Wifi', 'Cocina', 'Jardín', 'Piscina Privada']),
            new Room(3, 'Deluxe Ocean View', 'Habitación espaciosa con balcón y vista parcial al mar.', 280, 2, ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80'], ['Wifi', 'Balcón', 'Minibar']),
            new Room(4, 'Standard Double', 'Habitación confortable con dos camas dobles, cerca de la piscina principal.', 180, 4, ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'], ['Wifi', 'TV']),
        ];
    }

    async findAll() {
        return this.rooms;
    }

    async findById(id) {
        return this.rooms.find(r => r.id === parseInt(id));
    }
}
