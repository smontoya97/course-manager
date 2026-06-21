import { useEffect } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';

import { CourseForm } from './components/CourseForm/CourseForm';
import { CourseInfo } from './components/CourseInfo/CourseInfo';
import { Courses } from './components/Courses/Courses';
import { Header } from './components/Header/Header';
import { Login } from './components/Login/Login';
import { Registration } from './components/Registration/Registration';
import { getAuthors, getCourses } from './services';
import { setAuthors } from './store/slices/authorsSlice';
import { setCourses } from './store/slices/coursesSlice';
import { useAppDispatch, useAppSelector } from './store/hooks';

import styles from './app.module.css';

function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.user.token);

  useEffect(() => {
    if (!token) {
      return;
    }

    const fetchInitialData = async () => {
      try {
        const [authors, courses] = await Promise.all([getAuthors(token), getCourses(token)]);
        const loadedAuthors = Array.isArray(authors) ? authors : [];
        const loadedCourses = Array.isArray(courses) ? courses : [];

        dispatch(setAuthors(loadedAuthors));
        dispatch(setCourses(loadedCourses));
      } catch (error) {
        console.error('Failed to load initial data', error);
      }
    };

    fetchInitialData();
  }, [dispatch, token]);

  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<Navigate to={token ? '/courses' : '/login'} replace />} />
          <Route path="/login" element={token ? <Navigate to="/courses" replace /> : <Login />} />
          <Route path="/registration" element={token ? <Navigate to="/courses" replace /> : <Registration />} />
          <Route path="/courses/add" element={token ? <CourseForm /> : <Navigate to="/login" replace />} />
          <Route path="/courses" element={token ? <CoursesPage /> : <Navigate to="/login" replace />} />
          <Route path="/courses/:courseId" element={token ? <CourseInfoPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to={token ? '/courses' : '/login'} replace />} />
        </Routes>
      </div>
    </div>
  );
}

function CoursesPage() {
  const navigate = useNavigate();

  return (
    <Courses
      handleShowCourse={(courseId) => navigate(`/courses/${courseId}`)}
    />
  );
}

function CourseInfoPage() {
  const { courseId } = useParams();
  const courses = useAppSelector((state) => state.courses);
  const authors = useAppSelector((state) => state.authors);

  const selectedCourse = courses.find((course) => course.id === courseId);

  if (!selectedCourse) {
    return <Navigate to="/courses" replace />;
  }

  const selectedCourseAuthors = authors.filter((author) => selectedCourse.authors.includes(author.id));

  return (
    <CourseInfo
      course={selectedCourse}
      authorsList={selectedCourseAuthors}
    />
  );
}

export default App;
