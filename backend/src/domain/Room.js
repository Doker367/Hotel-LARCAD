export class Room {
    constructor(id, name, description, price, capacity, images, amenities) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.capacity = capacity;
        this.images = images || [];
        this.amenities = amenities || [];
    }

    validate() {
        if (!this.name) throw new Error("Room must have a name");
        if (this.price <= 0) throw new Error("Price must be positive");
    }
}
