import type { Author, Course } from "../../types";
import { formatCreationDate } from '../../helpers/formatCreationDate';
import { getCourseDuration } from '../../helpers/getCourseDuration';
import { Button } from "../../common/Button/Button";
import { BUTTON_BACK_TEXT } from "./constants";

import styles from './courseInfo.module.css';

export const CourseInfo = ({ course, authorsList, onBack }: CourseInfoProps) => {
    return (
        <div className={styles.container}>
            <h1>{course.title}</h1>
            <div className={styles.courseInfo}>
                <div className={styles.description}>
                    <h3>Description:</h3>
                    <p>{course.description}</p>
                </div>
                <div>
                    <p>
                        <b>ID: </b>
                        {course.id}
                    </p>
                    <p>
                        <b>Duration: </b>
                        {getCourseDuration(course.duration)}
                    </p>
                    <p>
                        <b>Created: </b>
                        {formatCreationDate(course.creationDate)}
                    </p>
                    <div>
                        <b>Authors</b>
                        <ul className={styles.authorsList}>
                            {authorsList.map((author) => (
                                <li key={author.id}>{author.name}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className={styles.backButton}>
                <Button buttonText={BUTTON_BACK_TEXT} handleClick={onBack} />
            </div>
        </div>
    );
}

interface CourseInfoProps {
    course: Course;
    authorsList: Author[];
    onBack: () => void;
}