//#region Dependencies
import { RoutesAPI } from '../constants/routesApi';
import { GetJobsRequest, JobsResponse } from '../types/jobs.models';
import { HttpClienteConsumoAPI_Get } from '../utils/HttpClient';
//#endregion

//#region Const
const baseUrl =
    RoutesAPI.Remotive;

const controller =
    '/remote-jobs';
//#endregion

//#region Endpoints
export const GetJobs = (filters?: GetJobsRequest) =>
    HttpClienteConsumoAPI_Get<JobsResponse>(
        baseUrl,
        controller,
        {
            params: filters,
        }
    );

export const SearchForJobs = (
    search: string
) =>
    HttpClienteConsumoAPI_Get<JobsResponse>(
        baseUrl,
        controller,
        {
            params:{
                search
            }
        }
    );
//#endregion