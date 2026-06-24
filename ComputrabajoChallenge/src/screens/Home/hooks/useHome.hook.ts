//#region Dependencies
import { useCallback, useEffect, useState } from "react";
import useCategoriesStore from "../../../store/categories.store";
import useJobsStore from "../../../store/jobs.store";
import { Job } from "../../../types/jobs.models";
import useJobTypesStore from "../../../store/jobTypes.store";
//#endregion

const useHome = () => {
    //#region Stores
    const {
        jobs, 
        favorites,
        loading,
        refreshing,
        error,
        search,
        selectedCategory,
        selectedJobType,
        loadJobs,
        refreshJobs,
        toggleFavorite,
        setSearch,
        setCategory,
        setJobType,
        clearFilters,
    } = useJobsStore();

    const { categories, loadCategories } = useCategoriesStore();
    const { jobTypes, loadJobTypes } = useJobTypesStore();
    const [modalVisibleCategories, setModalVisibleCategories] = useState(false);
    const [modalVisibleJobTypes, setModalVisibleJobTypes] = useState(false);
    //#endregion

    //#region Initial Load
    useEffect(() => {
        loadCategories();
        loadJobs();
        loadJobTypes();
    }, [loadCategories, loadJobs, loadJobTypes]);
    //#endregion

    //#region Search
    const handleSearch = useCallback(
        (value: string) => {
            setSearch(value);
        },
        [setSearch]
    );
    //#endregion

    //#region Category
    const handleCategory = useCallback(
        (value: string | number) => {
            setCategory(String(value));
        },
        [setCategory]
    );
    //#endregion

    //#region Job Type
    const handleJobType = useCallback(
        (value: string | number) => {
            setJobType(String(value));
        },
        [setJobType]
    );
    //#endregion

    //#region Refresh
    const handleRefresh = useCallback(() => {
        refreshJobs();
    }, [refreshJobs]);
    //#endregion

    //#region Favorites
    const handleFavorite = useCallback(
        (job: Job) => {
            toggleFavorite(job);
        },
        [toggleFavorite]
    );

    const selectedCategoryName =
        categories.find(
            category => category.slug === selectedCategory
        )?.name ?? selectedCategory;

    const selectedJobTypeName: string =
        String(jobTypes[selectedJobType as keyof typeof jobTypes] ??
        selectedJobType);
    //#endregion

    return {
        jobs,
        favorites,
        categories,
        jobTypes,
        loading,
        refreshing,
        error,
        search,
        selectedCategory,
        selectedJobType,
        handleSearch,
        handleCategory,
        handleJobType,
        handleRefresh,
        handleFavorite,
        clearFilters,
        modalVisibleCategories,
        setModalVisibleCategories,
        modalVisibleJobTypes,
        setModalVisibleJobTypes,
        selectedCategoryName,
        selectedJobTypeName
    };
};

export default useHome;