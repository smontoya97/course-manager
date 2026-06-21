import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Course } from '../../types';

const initialState: Course[] = [];

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {
        setCourses: (_state, action: PayloadAction<Course[]>) => action.payload,
        addCourse: (state, action: PayloadAction<Course>) => {
            state.push(action.payload);
        },
        updateCourse: (state, action: PayloadAction<Course>) => {
            const index = state.findIndex((course) => course.id === action.payload.id);
            if (index !== -1) {
                state[index] = action.payload;
            }
        },
        removeCourse: (state, action: PayloadAction<string>) => state.filter((course) => course.id !== action.payload),
    },
});

export const { setCourses, addCourse, updateCourse, removeCourse } = coursesSlice.actions;
export default coursesSlice.reducer;
