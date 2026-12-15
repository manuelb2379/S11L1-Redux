import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs';

/* thunk della ricerca: createAsyncThunk invia da solo pending, fulfilled e rejected */
export const searchJobs = createAsyncThunk(
    'jobs/search',
    async (query, { signal }) => {
        const response = await fetch(`${API_URL}?search=${encodeURIComponent(query)}&limit=20`, { signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = await response.json();
        return result.data; // diventa action.payload in fulfilled
    },
);

const jobsSlice = createSlice({
    name: 'jobs',
    initialState: { items: [], isLoading: false, errore: null },
    reducers: {},
    /* i tre stati della fetch, ma nello store */
    extraReducers: (builder) =>
        builder
            .addCase(searchJobs.pending, (state) => {
                state.isLoading = true;
                state.errore = null;
            })
            .addCase(searchJobs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(searchJobs.rejected, (state, action) => {
                if (action.meta.aborted) return; // fetch annullata, ne sta già partendo un'altra
                state.isLoading = false;
                state.errore = action.error.message;
            }),
});

export default jobsSlice.reducer;