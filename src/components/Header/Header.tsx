
import { Button } from '../../common/Button/Button';
import { Logo } from './components/Logo/Logo';
import { BUTTON_LOGOUT_TEXT } from './constants';

import styles from './header.module.css';

export const Header = () => (
    <div className={styles.headerContainer}>
      <Logo />
      <div className={styles.userContainer}>
        <p className={styles.userName}>Santiago Montoya</p>
        <Button buttonText={BUTTON_LOGOUT_TEXT} handleClick={() => console.log('Logout')} />
      </div>
    </div>
)