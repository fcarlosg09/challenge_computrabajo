//#region Dependencies
import { create } from "zustand";
import JobService from "../services/JobService";
import { Job } from "../types/jobs.models";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    persist,
    createJSONStorage,
} from "zustand/middleware";
//#endregion

export interface JobsStore {
    allJobs: Job[];
    jobs: Job[];
    favorites: Job[];
    loading: boolean;
    refreshing: boolean;
    error: string | null;
    search: string;
    selectedCategory: string;
    selectedJobType: string;
    loadJobs: () => Promise<void>;
    refreshJobs: () => Promise<void>;
    applyFilters: () => void;
    toggleFavorite: (
        job: Job
    ) => void;
    setSearch: (
        value: string
    ) => void;
    setCategory: (
        value: string
    ) => void;
    setJobType: (
        value: string
    ) => void;
    clearFilters: () => void;
}

const useJobsStore = create<JobsStore>()(
    persist(
        (set, get) => ({
            allJobs: [],
            jobs: [],
            favorites: [],
            loading: false,
            refreshing: false,
            error: null,
            search: "",
            selectedCategory: "",
            selectedJobType: "",
            //#region Load Jobs
            loadJobs: async () => {
                if (
                    get().allJobs.length > 0
                ) {
                    return;
                }

                try {
                    set({
                        loading: true,
                        error: null,
                    });

                    const jobsData =
                        await JobService.getJobs({
                            search: "",
                            category: undefined,
                        });

                    set({
                        allJobs: jobsData,
                        jobs: jobsData,
                        loading: false,
                    });

                    get().applyFilters();
                }
                catch {
                    set({
                        loading: false,
                        error: "Unable to load jobs.",
                    });
                }
            },
            //#endregion
            //#region Apply Filters
            applyFilters: () => {
                const {
                    allJobs,
                    search,
                    selectedCategory,
                    selectedJobType,
                } = get();

                let result =
                    [...allJobs];

                if (
                    search.trim() !== ""
                ) {
                    const query =
                        search.toLowerCase();

                    result =
                        result.filter(
                            job =>
                                job.title
                                    ?.toLowerCase()
                                    .includes(query) ||
                                job.company_name
                                    ?.toLowerCase()
                                    .includes(query)
                        );
                }

                if (
                    selectedCategory &&
                    selectedCategory !== "all"
                ) {
                    result =
                        result.filter(
                            job => {

                                if (
                                    !job.category
                                ) {
                                    return false;
                                }

                                const jobCatLower =
                                    job.category.toLowerCase();

                                const selectedLower =
                                    selectedCategory.toLowerCase();

                                if (
                                    jobCatLower ===
                                    selectedLower
                                ) {
                                    return true;
                                }

                                const normalizedSlug =
                                    selectedLower
                                        .replace(/-/g, " ")
                                        .replace(/_/g, " ");

                                if (
                                    jobCatLower.includes(
                                        normalizedSlug
                                    ) ||
                                    normalizedSlug.includes(
                                        jobCatLower
                                    )
                                ) {
                                    return true;
                                }

                                if (
                                    selectedLower ===
                                        "software-dev" &&
                                    jobCatLower.includes(
                                        "software"
                                    )
                                ) {
                                    return true;
                                }

                                if (
                                    selectedLower ===
                                        "customer-support" &&
                                    jobCatLower.includes(
                                        "customer"
                                    )
                                ) {
                                    return true;
                                }

                                return false;
                            }
                        );
                }

                if (
                    selectedJobType &&
                    selectedJobType !== "all"
                ) {
                    result =
                        result.filter(
                            job =>
                                job.job_type ===
                                selectedJobType
                        );
                }

                set({
                    jobs: result,
                });
            },
            //#endregion
            //#region Refresh Jobs
            refreshJobs: async () => {
                try {
                    set({
                        refreshing: true,
                        search: "",
                        selectedCategory: "",
                        selectedJobType: "",
                    });

                    set({
                        allJobs: [],
                    });

                    await get()
                        .loadJobs();
                }
                finally {
                    set({
                        refreshing: false,
                    });
                }
            },
            //#endregion
            //#region Toggle Favorite
            toggleFavorite: (
                job: Job
            ) => {
                const favorites =
                    get().favorites;

                const exists =
                    favorites.some(
                        item =>
                            item.id ===
                            job.id
                    );

                if (exists) {

                    set({
                        favorites:
                            favorites.filter(
                                item =>
                                    item.id !==
                                    job.id
                            ),
                    });

                    return;
                }

                set({
                    favorites: [
                        ...favorites,
                        job,
                    ],
                });
            },
            //#endregion
            //#region Set Search
            setSearch: (
                value: string
            ) => {
                set({
                    search: value,
                });

                get()
                    .applyFilters();
            },
            //#endregion
            //#region Set Category
            setCategory: (
                value: string
            ) => {
                set({
                    selectedCategory:
                        value,
                });

                get()
                    .applyFilters();
            },
            //#endregion
            //#region Set Job Type
            setJobType: (
                value: string
            ) => {
                set({
                    selectedJobType:
                        value,
                });

                get()
                    .applyFilters();
            },
            //#endregion
            //#region Clear Filters
            clearFilters: () => {
                set({
                    search: "",
                    selectedCategory:
                        "",
                    selectedJobType:
                        "",
                });

                get()
                    .applyFilters();
            }
            //#endregion
        }),
        {
            name: "jobs-storage",
            storage:
                createJSONStorage(
                    () =>
                        AsyncStorage
                ),
            partialize: (
                state
            ) => ({
                favorites:
                    state.favorites,
            }),
        }
    )
);

export default useJobsStore;