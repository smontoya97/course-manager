import { Link } from 'react-router-dom';
import { useState } from "react";

import type { Author, Course } from "../../types";
import { SearchBar } from "../SearchBar/SearchBar";
import { CourseCard } from "./components/CourseCard/CourseCard";
import { EmptyCourseList } from "./components/EmptyCourseList/EmptyCourseList";
import { BUTTON_ADD_NEW_COURSE_TEXT } from "./constants";

import styles from "./courses.module.css";

export const Courses = ({ coursesList, authorsList, handleShowCourse }: CoursesProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSearchQuery, setActiveSearchQuery] = useState("");

    const normalizedQuery = activeSearchQuery.trim().toLowerCase();
    const visibleCourses = normalizedQuery
        ? coursesList.filter((course) => {
            const searchInTitle = course.title.toLowerCase().includes(normalizedQuery);
            const searchInId = course.id.toLowerCase().includes(normalizedQuery);

            return searchInTitle || searchInId;
        })
        : coursesList;

    return (
        <>
            {coursesList.length === 0 || visibleCourses.length === 0 ? (
                <EmptyCourseList />
            ) : (
                <>
                    <div className={styles.panel}>
                        <SearchBar
                            searchValue={searchQuery}
                            onSearchChange={(event) => setSearchQuery(event.target.value)}
                            onSearch={() => setActiveSearchQuery(searchQuery)}
                        />
                        <Link to="/courses/add" className={styles.addCourseLink}>
                            {BUTTON_ADD_NEW_COURSE_TEXT}
                        </Link>
                    </div>

                    {visibleCourses.map((course) => {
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
