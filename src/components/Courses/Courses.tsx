import { Button } from "../../common/Button/Button";
import type { Author, Course } from "../../types";
import { CourseCard } from "./components/CourseCard/CourseCard";
import { EmptyCourseList } from "./components/EmptyCourseList/EmptyCourseList";
import { BUTTON_ADD_NEW_COURSE_TEXT } from "./constants";

import styles from "./courses.module.css";

export const Courses = ({ coursesList, authorsList, handleShowCourse }: CoursesProps) => {
    return (
        <>
            {coursesList.length === 0 ? (
                <EmptyCourseList />
            ) : (
                <>
                    <div className={styles.panel}>
                        <Button buttonText={BUTTON_ADD_NEW_COURSE_TEXT} handleClick={() => console.log("Add new course")} />
                    </div>

                    {coursesList.map((course) => {
                        const courseAuthors = authorsList.filter((author) =>
                            course.authors.includes(author.id)
                        );

                        return (
                            <CourseCard
                                key={course.id}
                                course={course}
                                handleShowCourse={handleShowCourse}
                                authorsList={courseAuthors}
                            />
                        );
                    })}
                </>
            )}
        </>
    );
};

interface CoursesProps {
    coursesList: Course[];
    authorsList: Author[];
    handleShowCourse: (courseId: string) => void;
}
