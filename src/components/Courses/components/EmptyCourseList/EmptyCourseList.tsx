import { Button } from "../../../../common/Button/Button";
import { BUTTON_ADD_NEW_COURSE_TEXT } from "../../constants";

import styles from "./empty-course-list.module.css";

export const EmptyCourseList = () => (
    <div className={styles.emptyList}>
        <h2>Your list is empty</h2>
        <p>Please use "Add New Course" button to add your first course</p>
        <Button buttonText={BUTTON_ADD_NEW_COURSE_TEXT} handleClick={() => console.log('Add new course')} />
    </div>
);
