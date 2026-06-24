export interface Job {
    id: number;
    url: string;
    title: string;
    company_name: string;
    company_logo: string | null;
    category: string;
    job_type: string;
    publication_date: string;
    candidate_required_location: string;
    salary: string;
    description: string;
}

export interface GetJobsRequest {
    search?: string;
    category?: string;
    companyName?: string;
    limit?: number;
}

export interface JobsResponse {
    jobs: Job[];
}