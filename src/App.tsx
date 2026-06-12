import { useState } from 'react';

import { Courses } from './components/Courses/Courses';
import { CourseInfo } from './components/CourseInfo/CourseInfo';
import { Header } from './components/Header/Header';
import { mockedCoursesList, mockedAuthorsList } from './constants';

import styles from './app.module.css';

function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const selectedCourse = mockedCoursesList.find((course) => course.id === selectedCourseId) ?? null;
  const selectedCourseAuthors = selectedCourse
    ? mockedAuthorsList.filter((author) => selectedCourse.authors.includes(author.id))
    : [];

  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        {selectedCourse ? (
          <CourseInfo
            course={selectedCourse}
            authorsList={selectedCourseAuthors}
            onBack={() => setSelectedCourseId(null)}
          />
        ) : (
          <Courses
            coursesList={mockedCoursesList}
            authorsList={mockedAuthorsList}
            handleShowCourse={(courseId) => setSelectedCourseId(courseId)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
