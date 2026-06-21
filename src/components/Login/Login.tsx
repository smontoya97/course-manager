import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '../../common/Button/Button';
import { Input } from '../../common/Input/Input';
import { login, type LoginResponse } from '../../services';
import { isValidEmail } from '../../helpers/validation';
import { useAppDispatch } from '../../store/hooks';
import { setUserData } from '../../store/slices/userSlice';

import styles from './login.module.css';

const INITIAL_FORM_STATE = {
    email: '',
    password: '',
};

export const Login = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
    const [errors, setErrors] = useState<{ email?: string; password?: string; api?: string }>({});

    const validateForm = () => {
        const nextErrors: typeof errors = {};
        const normalizedEmail = formValues.email.trim();

        if (!normalizedEmail) {
            nextErrors.email = 'Email is required';
        } else if (!isValidEmail(normalizedEmail)) {
            nextErrors.email = 'Email format is invalid';
        }

        if (!formValues.password.trim()) {
            nextErrors.password = 'Password is required';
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
            const { result, user } = (await login({
                email: formValues.email.trim(),
                password: formValues.password,
            })) as LoginResponse;

            localStorage.setItem('token', result);
            localStorage.setItem('userName', user.name ?? '');
            localStorage.setItem('userEmail', user.email);

            dispatch(
                setUserData({
                    token: result,
                    name: user.name ?? '',
                    email: user.email,
                }),
            );

            navigate('/courses', { replace: true });
        } catch {
            setErrors({ api: 'Unable to login. Please try again.' });
        }
    };

    return (
        <div className={styles.container}>
            <h1>Login</h1>
            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit}>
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
                            autoComplete="current-password"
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

                    <Button buttonText="Login" handleClick={() => undefined} type="submit" />
                </form>
                <p>
                    If you don't have an account you may&nbsp;
                    <Link to="/registration">Registration</Link>
                </p>
            </div>
        </div>
    );
}
