import { Button } from '../../../../common/Button/Button';
import type { Author } from '../../../../types';

import styles from './authorItem.module.css';

export const AuthorItem = ({ author, buttonText, onAction }: AuthorItemProps) => (
    <div className={styles.authorItem}>
        <span>{author.name}</span>
        <Button
            buttonText={buttonText}
            handleClick={onAction}
            className={styles.actionButton}
        />
    </div>
);

interface AuthorItemProps {
    author: Author;
    buttonText: string;
    onAction: () => void;
}