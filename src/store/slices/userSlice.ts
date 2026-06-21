import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState {
    isAuth: boolean;
    name: string;
    email: string;
    token: string;
}

const token = localStorage.getItem('token') ?? '';
const initialState: UserState = {
    isAuth: Boolean(token),
    name: localStorage.getItem('userName') ?? '',
    email: localStorage.getItem('userEmail') ?? '',
    token,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUserData: (
            state,
            action: PayloadAction<{ name: string; email: string; token: string }>,
        ) => {
            state.isAuth = true;
            state.name = action.payload.name;
            state.email = action.payload.email;
            state.token = action.payload.token;
        },
        removeUserData: (state) => {
            state.isAuth = false;
            state.name = '';
            state.email = '';
            state.token = '';
        },
    },
});

export const { setUserData, removeUserData } = userSlice.actions;
export default userSlice.reducer;
