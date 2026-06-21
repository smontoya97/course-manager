import type { ChangeEvent } from 'react';

import { Button } from '../../../../common/Button/Button';
import { Input } from '../../../../common/Input/Input';

import styles from './createAuthor.module.css';

export const CreateAuthor = ({ authorName, onAuthorNameChange, onCreateAuthor }: CreateAuthorProps) => (
    <div className={styles.newAuthorContainer}>
        <h2>Author Name</h2>
        <Input
            placeholderText="Enter author name"
            labelText=""
            value={authorName}
            onChange={onAuthorNameChange}
        />
        <Button
            buttonText="Create author"
            handleClick={onCreateAuthor}
        />
    </div>
);

interface CreateAuthorProps {
    authorName: string;
    onAuthorNameChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onCreateAuthor: () => void;
}