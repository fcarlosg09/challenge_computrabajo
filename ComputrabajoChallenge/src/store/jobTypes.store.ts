//#region Dependencies
import { create } from 'zustand';
import JobTypesService from '../services/JobTypesService';
//#endregion

//#region Types
interface JobTypesStore {
    jobTypes: string[];
    loading: boolean;
    error: string | null;
    loadJobTypes: () => Promise<void>;
    clearJobTypes: () => void;
}
//#endregion

const useJobTypesStore = create<JobTypesStore>((set) => ({
    jobTypes: [],
    loading: false,
    error: null,
    loadJobTypes: async () => {
        try {
            set({
                loading: true,
                error: null,
            });

            const jobTypes =
                JobTypesService.getJobTypes();

            set({
                jobTypes,
                loading: false,
            });
        } catch {
            set({
                loading: false,
                error: 'Unable to load job types.',
            });
        }
    },
    clearJobTypes: () => {
        set({
            jobTypes: [],
            error: null,
        });
    }
}));

export default useJobTypesStore;