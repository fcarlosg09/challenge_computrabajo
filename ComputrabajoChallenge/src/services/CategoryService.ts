//#region Dependencies
import { GetCategories } from '../endpoints/categories.api';
import { Category } from '../types/categories.models';
//#endregion

class CategoryService {
    //#region Get Categories
    static async getCategories(): Promise<Category[]> {
        const response =
            await GetCategories();

        return [
        {
            id: 0,
            name: "All",
            slug: 'all'
        },
        ...response.jobs
    ];
    }
    //#endregion
}

export default CategoryService;