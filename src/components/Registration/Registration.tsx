import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '../../common/Button/Button';
import { Input } from '../../common/Input/Input';
import { createUser } from '../../services';
import { isValidEmail, isValidName, isValidPassword } from '../../helpers/validation';

import styles from './registration.module.css';

const INITIAL_FORM_STATE = {
    name: '',
    email: '',
    password: '',
};

export const Registration = () => {
    const navigate = useNavigate();
    const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; api?: string }>({});

    const validateForm = () => {
        const nextErrors: typeof errors = {};
        const normalizedName = formValues.name.trim();
        const normalizedEmail = formValues.email.trim();

        if (!normalizedName) {
            nextErrors.name = 'Name is required';
        } else if (!isValidName(normalizedName)) {
            nextErrors.name = 'Name must be 2-50 characters and contain only letters, spaces, apostrophes, or hyphens';
        }

        if (!normalizedEmail) {
            nextErrors.email = 'Email is required';
        } else if (!isValidEmail(normalizedEmail)) {
            nextErrors.email = 'Email format is invalid';
        }

        if (!formValues.password.trim()) {
            nextErrors.password = 'Password is required';
        } else if (!isValidPassword(formValues.password)) {
            nextErrors.password = 'Password must be 8-32 characters and contain at least one letter and one number';
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            await createUser({
                name: formValues.name.trim(),
                email: formValues.email.trim(),
                password: formValues.password,
            });

            navigate('/login', { replace: true });
        } catch (error) {
            setErrors((currentErrors) => ({
                ...currentErrors,
                api: error instanceof Error ? error.message : 'Unable to register. Please try again.',
            }));
        }
    };

    return (
        <div className={styles.container}>
            <h1>Registration</h1>
            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <Input
                            labelText="Name"
                            placeholderText="Enter name"
                            autoComplete="name"
                            type="text"
                            invalid={Boolean(errors.name)}
                            value={formValues.name}
                            onChange={(event) => {
                                setFormValues((currentValues) => ({ ...currentValues, name: event.target.value }));
                                setErrors((currentErrors) => ({ ...currentErrors, name: undefined, api: undefined }));
                            }}
                        />
                        {errors.name ? <p className={styles.error}>{errors.name}</p> : null}
                    </div>

                    <div className={styles.field}>
                        <Input
                            labelText="Email"
                            placeholderText="Enter email"
                            type="email"
                            autoComplete="email"
                            invalid={Boolean(errors.email)}
                            value={formValues.email}
                            onChange={(event) => {
                                setFormValues((currentValues) => ({ ...currentValues, email: event.target.value }));
                                setErrors((currentErrors) => ({ ...currentErrors, email: undefined, api: undefined }));
                            }}
                        />
                        {errors.email ? <p className={styles.error}>{errors.email}</p> : null}
                    </div>

                    <div className={styles.field}>
                        <Input
                            labelText="Password"
                            placeholderText="Enter password"
                            type="password"
                            autoComplete="new-password"
                            invalid={Boolean(errors.password)}
                            value={formValues.password}
                            onChange={(event) => {
                                setFormValues((currentValues) => ({ ...currentValues, password: event.target.value }));
                                setErrors((currentErrors) => ({ ...currentErrors, password: undefined, api: undefined }));
                            }}
                        />
                        {errors.password ? <p className={styles.error}>{errors.password}</p> : null}
                    </div>

                    {errors.api ? <p className={styles.error}>{errors.api}</p> : null}

                    <Button buttonText="Registration" handleClick={() => undefined} type="submit" />
                </form>
                <p>
                    If you have an account you may&nbsp;
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};