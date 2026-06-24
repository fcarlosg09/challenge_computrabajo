//#region Dependencies
import { jobTypes } from '../constants/constants';
//#endregion

class JobTypesService {
    //#region Get Job Types
    static getJobTypes(): string[] {
        return Object.keys(jobTypes); 
    }
    //#endregion
}

export default JobTypesService;