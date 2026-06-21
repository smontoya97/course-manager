import editIcon from '../../../../assets/editButtonIcon.svg';
import deleteIcon from '../../../../assets/deleteButtonIcon.svg';
import { Button } from '../../../../common/Button/Button';
import { formatCreationDate } from '../../../../helpers/formatCreationDate';
import { getCourseDuration } from '../../../../helpers/getCourseDuration';
import type { Course, Author } from '../../../../types';
import { BUTTON_SHOW_COURSE_TEXT } from '../../constants';
import { useAppDispatch } from '../../../../store/hooks';
import { removeCourse } from '../../../../store/slices/coursesSlice';

import styles from './courseCard.module.css';

export const CourseCard = ({ course, handleShowCourse, authorsList }: CourseCardProps) => {
    const dispatch = useAppDispatch();

    const handleDelete = () => {
        dispatch(removeCourse(course.id));
    };

    return (
        <div className={styles.cardContainer}>
            <div className={styles.cardText}>
                <h2>{course.title}</h2>
                <p>{course.description}</p>
            </div>
            <div className={styles.cardDetails}>
                <p>
                    <b>Authors: </b>
                    {authorsList.map((author) => author.name).join(', ')}
                </p>
                <p>
                    <b>Duration:</b>
                    <span>{getCourseDuration(course.duration)}</span>
                </p>
                <p>
                    <b>Created: </b>
                    <span>{formatCreationDate(course.creationDate)}</span>
                </p>
                <div className={styles.buttonsContainer}>
                    <Button
                        buttonText={BUTTON_SHOW_COURSE_TEXT}
                        handleClick={() => handleShowCourse(course.id)}
                        className={styles.showButton}
                    />
                    <Button
                        handleClick={() => undefined}
                        className={styles.iconButton}
                        icon={editIcon}
                        ariaLabel="Update course"
                    />
                    <Button
                        handleClick={handleDelete}
                        className={styles.iconButton}
                        icon={deleteIcon}
                        ariaLabel="Delete course"
                    />
                </div>
            </div>
        </div>
    );
};

interface CourseCardProps {
    course: Course;
    handleShowCourse: (courseId: string) => void;
    authorsList: Author[];
}
