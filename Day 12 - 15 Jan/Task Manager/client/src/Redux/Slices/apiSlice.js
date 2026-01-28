import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URI });

export const apiSlice = createApi({
    baseQuery,
    tagTypes:[],
    endpoints: (builder) => ({}),
})
