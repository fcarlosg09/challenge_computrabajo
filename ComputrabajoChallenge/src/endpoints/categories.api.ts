//#region Dependencies
import { RoutesAPI } from '../constants/routesApi';
import { CategoriesResponse } from '../types/categories.models';
import { JobsResponse } from '../types/jobs.models';
import { HttpClienteConsumoAPI_Get } from '../utils/HttpClient';
//#endregion

//#region Const
const baseUrl =
    RoutesAPI.Remotive;

const controller =
    '/remote-jobs';
//#endregion

//#region Endpoints
export const GetCategories = () =>
    HttpClienteConsumoAPI_Get<CategoriesResponse>(
        baseUrl,
        `${controller}/categories`
    );

export const FilterCategory = (
    category:string
)=>
    HttpClienteConsumoAPI_Get<JobsResponse>(
        baseUrl,
        controller,
        {
            params:{
                category
            }
        }
    );
//#endregion