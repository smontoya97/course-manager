import { Link } from 'react-router-dom';

import { BUTTON_ADD_NEW_COURSE_TEXT } from "../../constants";
import styles from "./emptyCourseList.module.css";

export const EmptyCourseList = () => (
    <div className={styles.emptyList}>
        <h2>Your list is empty</h2>
        <p>Please use "Add New Course" button to add your first course</p>
        <Link to="/courses/add" className={styles.addCourseLink}>
            {BUTTON_ADD_NEW_COURSE_TEXT}
        </Link>
    </div>
);
