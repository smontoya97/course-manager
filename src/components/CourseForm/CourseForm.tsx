import { useMemo, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '../../common/Button/Button';
import { Input } from '../../common/Input/Input';
import { getCourseDuration } from '../../helpers/getCourseDuration';
import { getCurrentDate } from '../../helpers/getCurrentDate';
import type { Author, Course } from '../../types';

import { AuthorItem } from './components/AuthorItem/AuthorItem';
import { CreateAuthor } from './components/CreateAuthor/CreateAuthor';
import styles from './courseForm.module.css';

export const CourseForm = ({ authorsList, createCourse, createAuthor }: CourseFormProps) => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [authorName, setAuthorName] = useState('');
    const [availableAuthors, setAvailableAuthors] = useState<Author[]>(authorsList);
    const [courseAuthors, setCourseAuthors] = useState<Author[]>([]);
    const [errors, setErrors] = useState<{
        title?: string;
        description?: string;
        duration?: string;
        authors?: string;
        authorName?: string;
    }>({});

    const durationText = useMemo(() => getCourseDuration(Number(duration || 0)), [duration]);

    const validateCourse = () => {
        const nextErrors: typeof errors = {};

        if (title.trim().length < 2) {
            nextErrors.title = 'Title is required.';
        }

        if (description.trim().length < 2) {
            nextErrors.description = 'Description is required.';
        }

        if (!duration || Number(duration) <= 0) {
            nextErrors.duration = 'Duration is required.';
        }

        if (courseAuthors.length === 0) {
            nextErrors.authors = 'Course authors is required.';
        }

        setErrors((currentErrors) => ({ ...currentErrors, ...nextErrors }));

        return Object.keys(nextErrors).length === 0;
    };

    const handleCreateAuthor = () => {
        const trimmedName = authorName.trim();

        if (trimmedName.length < 2) {
            setErrors((currentErrors) => ({ ...currentErrors, authorName: 'Author name is required.' }));
            return;
        }

        const newAuthor: Author = {
            id: String(Date.now()),
            name: trimmedName,
        };

        createAuthor(newAuthor);
        setAvailableAuthors((currentAuthors) => [...currentAuthors, newAuthor]);
        setAuthorName('');
        setErrors((currentErrors) => ({ ...currentErrors, authorName: undefined }));
    };

    const handleAddAuthor = (author: Author) => {
        setAvailableAuthors((currentAuthors) => currentAuthors.filter((currentAuthor) => currentAuthor.id !== author.id));
        setCourseAuthors((currentAuthors) => [...currentAuthors, author]);
        setErrors((currentErrors) => ({ ...currentErrors, authors: undefined }));
    };

    const handleDeleteAuthor = (author: Author) => {
        setCourseAuthors((currentAuthors) => currentAuthors.filter((currentAuthor) => currentAuthor.id !== author.id));
        setAvailableAuthors((currentAuthors) => [...currentAuthors, author]);
    };

    const handleCreateCourse = () => {
        if (!validateCourse()) {
            return;
        }

        const newCourse: Course = {
            id: String(Date.now()),
            title: title.trim(),
            description: description.trim(),
            creationDate: getCurrentDate(),
            duration: Number(duration),
            authors: courseAuthors.map((author) => author.id),
        };

        createCourse(newCourse);
        navigate('/courses');
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Course Edit/Create Page</h2>

            <div className={styles.form}>
                <h3 className={styles.mainInfoTitle}>Main Info</h3>

                <Input
                    labelText="Title"
                    placeholderText="Enter course title"
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value);
                        setErrors((currentErrors) => ({ ...currentErrors, title: undefined }));
                    }}
                    invalid={Boolean(errors.title)}
                />
                {errors.title ? <p className={styles.fieldError}>{errors.title}</p> : null}

                <label className={styles.fieldLabel}>
                    Description
                    <textarea
                        className={`${styles.description} ${errors.description ? styles.descriptionInvalid : ''}`}
                        placeholder="Enter course description"
                        value={description}
                        onChange={(event) => {
                            setDescription(event.target.value);
                            setErrors((currentErrors) => ({ ...currentErrors, description: undefined }));
                        }}
                    />
                </label>
                {errors.description ? <p className={styles.fieldError}>{errors.description}</p> : null}

                <h3 className={styles.sectionTitle}>Duration</h3>
                <div className={styles.duration}>
                    <div className={styles.durationInputWrapper}>
                        <Input
                            labelText="Duration"
                            placeholderText="Enter duration in minutes"
                            value={duration}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                const numericValue = event.target.value.replace(/\D/g, '');
                                setDuration(numericValue);
                                setErrors((currentErrors) => ({ ...currentErrors, duration: undefined }));
                            }}
                            invalid={Boolean(errors.duration)}
                            inputMode="numeric"
                        />
                    </div>
                    <p className={styles.durationText}>{durationText}</p>
                </div>
                {errors.duration ? <p className={styles.fieldError}>{errors.duration}</p> : null}

                <div className={styles.infoWrapper}>
                    <div className={styles.authorsColumn}>
                        <h3 className={styles.sectionTitle}>Authors</h3>

                        <CreateAuthor
                            authorName={authorName}
                            onAuthorNameChange={(event) => {
                                setAuthorName(event.target.value);
                                setErrors((currentErrors) => ({ ...currentErrors, authorName: undefined }));
                            }}
                            onCreateAuthor={handleCreateAuthor}
                        />
                        {errors.authorName ? <p className={styles.fieldError}>{errors.authorName}</p> : null}

                        <div className={styles.authorsContainer}>
                            <h4 className={styles.authorsListTitle}>Authors List</h4>

                            {availableAuthors.length === 0 ? (
                                <p className={styles.notification}>List is empty</p>
                            ) : (
                                availableAuthors.map((author) => (
                                    <AuthorItem
                                        key={author.id}
                                        author={author}
                                        buttonText="ADD"
                                        onAction={() => handleAddAuthor(author)}
                                    />
                                ))
                            )}
                        </div>
                    </div>

                    <div className={styles.courseAuthorsContainer}>
                        <h3 className={styles.courseAuthorsTitle}>Course authors</h3>

                        {courseAuthors.length === 0 ? (
                            <p className={styles.notification}>List is empty</p>
                        ) : (
                            courseAuthors.map((author) => (
                                <AuthorItem
                                    key={author.id}
                                    author={author}
                                    buttonText="DELETE"
                                    onAction={() => handleDeleteAuthor(author)}
                                />
                            ))
                        )}
                        {errors.authors ? <p className={styles.fieldError}>{errors.authors}</p> : null}
                    </div>
                </div>
            </div>

            <div className={styles.buttonsContainer}>
                <Button buttonText="Cancel" handleClick={() => navigate('/courses')} />
                <Button buttonText="Create course" handleClick={handleCreateCourse} />
            </div>
        </div>
    );
};

interface CourseFormProps {
    authorsList: Author[];
    createCourse: (course: Course) => void;
    createAuthor: (author: Author) => void;
}