export class DishController {
    constructor(dishRepository) {
        this.dishRepository = dishRepository;
    }

    async getDishes(req, res) {
        try {
            const dishes = await this.dishRepository.findAll();
            res.json(dishes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
