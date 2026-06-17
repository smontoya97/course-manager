import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';

import { Courses } from './components/Courses/Courses';
import { CourseInfo } from './components/CourseInfo/CourseInfo';
import { CourseForm } from './components/CourseForm/CourseForm';
import { Header } from './components/Header/Header';
import { Login } from './components/Login/Login';
import { Registration } from './components/Registration/Registration';
import { mockedCoursesList, mockedAuthorsList } from './constants';
import type { Author, Course } from './types';

import styles from './app.module.css';

function App() {
  const [coursesList, setCoursesList] = useState(mockedCoursesList);
  const [authorsList, setAuthorsList] = useState(mockedAuthorsList);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [userName, setUserName] = useState(() => localStorage.getItem('userName') ?? '');

  const handleCreateCourse = (course: Course) => {
    setCoursesList((currentCourses) => [...currentCourses, course]);
  };

  const handleCreateAuthor = (author: Author) => {
    setAuthorsList((currentAuthors) => [...currentAuthors, author]);
  };

  return (
    <div className={styles.wrapper}>
      <Header
        token={token}
        userName={userName}
        onLogout={() => {
          localStorage.removeItem('token');
          localStorage.removeItem('userName');
          setToken(null);
          setUserName('');
        }}
      />
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<Navigate to={token ? '/courses' : '/login'} replace />} />
          <Route
            path="/login"
            element={token ? <Navigate to="/courses" replace /> : <Login onLoginSuccess={(nextToken, nextUserName) => {
              localStorage.setItem('token', nextToken);
              localStorage.setItem('userName', nextUserName);
              setToken(nextToken);
              setUserName(nextUserName);
            }} />}
          />
          <Route path="/registration" element={token ? <Navigate to="/courses" replace /> : <Registration />} />
          <Route
            path="/courses/add"
            element={token ? <CourseForm authorsList={authorsList} createCourse={handleCreateCourse} createAuthor={handleCreateAuthor} /> : <Navigate to="/login" replace />}
          />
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
    />
  );
}

export default App;
