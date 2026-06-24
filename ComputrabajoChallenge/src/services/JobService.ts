//#region Dependencies
import { GetJobs } from '../endpoints/jobs.api';
import { GetJobsRequest, Job } from '../types/jobs.models';
//#endregion

class JobService {
    //#region Get Jobs
    static async getJobs(
        filters?: GetJobsRequest
    ): Promise<Job[]> {
        const response =
            await GetJobs(filters);

        return response.jobs;
    }
    //#endregion
}

export default JobService;