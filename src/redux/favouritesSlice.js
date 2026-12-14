import { createSlice } from '@reduxjs/toolkit';

/* slice dei preferiti: content contiene gli annunci salvati */
const favouritesSlice = createSlice({
    name: 'favourites',
    initialState: { content: [] },
    reducers: {
        addToFavourites: (state, action) => {
            if (!state.content.some((job) => job._id === action.payload._id)) {
                state.content.push(action.payload);
            }
        },
        removeFromFavourites: (state, action) => {
            state.content = state.content.filter(
                (job) => job._id !== action.payload,
            );
        },
    },
});

export const { addToFavourites, removeFromFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;