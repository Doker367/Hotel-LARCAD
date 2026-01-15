export class Dish {
    constructor(id, name, description, price, category, image, ingredients) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category; // 'Starters', 'Main', 'Dessert', 'Drinks'
        this.image = image;
        this.ingredients = ingredients || [];
    }
}
