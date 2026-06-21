import { Link } from "react-router-dom";

import type { Author, Course } from "../../types";
import { formatCreationDate } from '../../helpers/formatCreationDate';
import { getCourseDuration } from '../../helpers/getCourseDuration';
import { BUTTON_BACK_TEXT } from "./constants";

import styles from './courseInfo.module.css';

export const CourseInfo = ({ course, authorsList }: CourseInfoProps) => {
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
            <Link to="/courses" className={styles.backButton}>
                {BUTTON_BACK_TEXT}
            </Link>
        </div>
    );
}

interface CourseInfoProps {
    course: Course;
    authorsList: Author[];
}