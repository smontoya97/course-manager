import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Author } from '../../types';

const initialState: Author[] = [];

const authorsSlice = createSlice({
    name: 'authors',
    initialState,
    reducers: {
        setAuthors: (_state, action: PayloadAction<Author[]>) => action.payload,
        addAuthor: (state, action: PayloadAction<Author>) => {
            state.push(action.payload);
        },
    },
});

export const { setAuthors, addAuthor } = authorsSlice.actions;
export default authorsSlice.reducer;
