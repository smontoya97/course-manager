
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Button } from '../../common/Button/Button';
import { Logo } from './components/Logo/Logo';
import { BUTTON_LOGOUT_TEXT } from './constants';

import styles from './header.module.css';

export const Header = ({ token, userName, onLogout }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/registration';
  const logoTarget = token ? '/courses' : '/login';

  const handleLogout = () => {
    onLogout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={styles.headerContainer}>
      <Link to={logoTarget} className={styles.logoLink} aria-label="Go to home page">
        <Logo />
      </Link>

      {isAuthPage ? null : (
        <div className={styles.userContainer}>
          {token && userName ? <p className={styles.userName}>{userName}</p> : null}
          {token ? <Button buttonText={BUTTON_LOGOUT_TEXT} handleClick={handleLogout} /> : null}
        </div>
      )}
    </div>
  );
};

interface HeaderProps {
  token: string | null;
  userName: string;
  onLogout: () => void;
}