import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';

import { useAppSelector } from '../../store/hooks';
import { SearchBar } from '../SearchBar/SearchBar';
import { CourseCard } from './components/CourseCard/CourseCard';
import { EmptyCourseList } from './components/EmptyCourseList/EmptyCourseList';
import { BUTTON_ADD_NEW_COURSE_TEXT } from './constants';

import styles from './courses.module.css';

export const Courses = ({ handleShowCourse }: CoursesProps) => {
    const coursesList = useAppSelector((state) => state.courses);
    const authorsList = useAppSelector((state) => state.authors);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSearchQuery, setActiveSearchQuery] = useState('');

    const effectiveCoursesList = useMemo(
        () => (Array.isArray(coursesList) ? coursesList : []),
        [coursesList],
    );
    const effectiveAuthorsList = useMemo(
        () => (Array.isArray(authorsList) ? authorsList : []),
        [authorsList],
    );
    const normalizedQuery = useMemo(
        () => activeSearchQuery.trim().toLowerCase(),
        [activeSearchQuery],
    );
    const visibleCourses = useMemo(
        () =>
            normalizedQuery
                ? effectiveCoursesList.filter((course) => {
                    const searchInTitle = course.title.toLowerCase().includes(normalizedQuery);
                    const searchInId = course.id.toLowerCase().includes(normalizedQuery);

                    return searchInTitle || searchInId;
                })
                : effectiveCoursesList,
        [effectiveCoursesList, normalizedQuery],
    );

    const hasCourses = effectiveCoursesList.length > 0;
    const hasSearchResults = visibleCourses.length > 0;

    if (!hasCourses) {
        return <EmptyCourseList />;
    }

    return (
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

            {!hasSearchResults ? (
                <p className={styles.noResults}>No courses match your search.</p>
            ) : (
                visibleCourses.map((course) => {
                    const courseAuthors = effectiveAuthorsList.filter((author) =>
                        course.authors.includes(author.id),
                    );

                    return (
                        <CourseCard
                            key={course.id}
                            course={course}
                            handleShowCourse={handleShowCourse}
                            authorsList={courseAuthors}
                        />
                    );
                })
            )}
        </>
    );
};

interface CoursesProps {
    handleShowCourse: (courseId: string) => void;
}
