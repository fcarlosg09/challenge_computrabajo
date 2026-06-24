//#region Dependencies
import { create } from 'zustand';
import { Category } from '../types/categories.models';
import CategoryService from '../services/CategoryService';
//#endregion

//#region Types
interface CategoriesStore {
    categories: Category[];
    loading: boolean;
    error: string | null;
    loadCategories: () => Promise<void>;
    clearCategories: () => void;
}
//#endregion

const useCategoriesStore = create<CategoriesStore>((set) => ({
    categories: [],
    loading: false,
    error: null,
    loadCategories: async () => {
        try {
            set({
                loading: true,
                error: null,
            });

            const categories =
                await CategoryService.getCategories();

            set({
                categories,
                loading: false,
            });
        } catch {
            set({
                loading: false,
                error: 'Unable to load categories.',
            });
        }
    },
    clearCategories: () => {
        set({
            categories: [],
            error: null,
        });
    }
}));

export default useCategoriesStore;