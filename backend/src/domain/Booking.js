export class Booking {
    constructor(id, roomId, userId, startDate, endDate, totalPrice, guests) {
        this.id = id;
        this.roomId = roomId;
        this.userId = userId;
        this.startDate = new Date(startDate);
        this.endDate = new Date(endDate);
        this.totalPrice = totalPrice;
        this.guests = guests;
        this.status = 'PENDING'; // PENDING, CONFIRMED, CANCELLED
    }

    confirm() {
        this.status = 'CONFIRMED';
    }

    cancel() {
        this.status = 'CANCELLED';
    }
}
