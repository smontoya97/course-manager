import { Button } from '../../../../common/Button/Button';
import { formatCreationDate } from '../../../../helpers/formatCreationDate';
import { getCourseDuration } from '../../../../helpers/getCourseDuration';
import type { Course, Author } from '../../../../types';
import { BUTTON_SHOW_COURSE_DETAILS_TEXT } from '../../constants';

import styles from './course-card.module.css';

export const CourseCard = ({ course, handleShowCourse, authorsList }: CourseCardProps) => (
    <div className={styles.cardContainer}>
        <div className={styles.cardText}>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
        </div>
        <div className={styles.cardDetails}>
            <p>
                <b>Authors: </b>
                {authorsList.map((author) => (author.name)).join(', ')}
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
                <Button buttonText={BUTTON_SHOW_COURSE_DETAILS_TEXT} handleClick={() => handleShowCourse(course.id)} />
            </div>
        </div>
    </div>
)

interface CourseCardProps {
    course: Course;
    handleShowCourse: (courseId: string) => void;
    authorsList: Author[];
}
