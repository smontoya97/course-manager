import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';

import { Courses } from './components/Courses/Courses';
import { CourseInfo } from './components/CourseInfo/CourseInfo';
import { Header } from './components/Header/Header';
import { Login } from './components/Login/Login';
import { Registration } from './components/Registration/Registration';
import { mockedCoursesList, mockedAuthorsList } from './constants';

import styles from './app.module.css';

function App() {
  const [coursesList] = useState(mockedCoursesList);
  const [authorsList] = useState(mockedAuthorsList);
  const token = localStorage.getItem('token');

  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<Navigate to={token ? '/courses' : '/login'} replace />} />
          <Route path="/login" element={token ? <Navigate to="/courses" replace /> : <Login />} />
          <Route path="/registration" element={token ? <Navigate to="/courses" replace /> : <Registration />} />
          <Route path="/courses" element={<CoursesPage coursesList={coursesList} authorsList={authorsList} />} />
          <Route
            path="/courses/:courseId"
            element={<CourseInfoPage coursesList={coursesList} authorsList={authorsList} />}
          />
          <Route path="*" element={<Navigate to={token ? '/courses' : '/login'} replace />} />
        </Routes>
      </div>
    </div>
  );
}

interface CoursesPageProps {
  coursesList: typeof mockedCoursesList;
  authorsList: typeof mockedAuthorsList;
}

function CoursesPage({ coursesList, authorsList }: CoursesPageProps) {
  const navigate = useNavigate();

  return (
    <Courses
      coursesList={coursesList}
      authorsList={authorsList}
      handleShowCourse={(courseId) => navigate(`/courses/${courseId}`)}
    />
  );
}

interface CourseInfoPageProps {
  coursesList: typeof mockedCoursesList;
  authorsList: typeof mockedAuthorsList;
}

function CourseInfoPage({ coursesList, authorsList }: CourseInfoPageProps) {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const selectedCourse = coursesList.find((course) => course.id === courseId);

  if (!selectedCourse) {
    return <Navigate to="/courses" replace />;
  }

  const selectedCourseAuthors = authorsList.filter((author) => selectedCourse.authors.includes(author.id));

  return (
    <CourseInfo
      course={selectedCourse}
      authorsList={selectedCourseAuthors}
      onBack={() => navigate('/courses')}
    />
  );
}

export default App;
