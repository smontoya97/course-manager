import { Courses } from './components/Courses/Courses';
import { Header } from './components/Header/Header';
import { mockedCoursesList, mockedAuthorsList } from './constants';

import styles from './app.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <Courses coursesList={mockedCoursesList} authorsList={mockedAuthorsList} handleShowCourse={(courseId) => console.log(courseId)} />
      </div>
    </div>
  );
}

export default App
