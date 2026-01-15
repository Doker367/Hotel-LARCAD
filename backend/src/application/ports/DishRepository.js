/**
 * Interface for DishRepository
 * @interface
 */
export class DishRepository {
    async findAll() { throw new Error('Not implemented'); }
    async findByCategory(category) { throw new Error('Not implemented'); }
}
