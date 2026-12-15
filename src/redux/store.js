import { configureStore } from "@reduxjs/toolkit";
import favouritesReducer from "./favouritesSlice";
import jobsReducer from "./jobsSlice";
import { jobsApi } from "./jobsApi";

export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    jobs: jobsReducer,
    [jobsApi.reducerPath]: jobsApi.reducer, // cache di rtk query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(jobsApi.middleware),
});
