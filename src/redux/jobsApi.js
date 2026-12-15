import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/* rtk query: endpoint dichiarati una volta, hook e cache generati da soli */
export const jobsApi = createApi({
    reducerPath: 'jobsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://strive-benchmark.herokuapp.com/api/' }),
    endpoints: (build) => ({
        getJobsByCompany: build.query({
            query: (company) => ({ url: 'jobs', params: { company } }), // diventa jobs?company=nome
            transformResponse: (response) => response.data,
        }),
    }),
});

export const { useGetJobsByCompanyQuery } = jobsApi;