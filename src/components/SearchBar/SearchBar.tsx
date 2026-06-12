import type { ChangeEvent } from 'react';
import { Button } from '../../common/Button/Button';
import { Input } from '../../common/Input/Input';
import styles from './searhBar.module.css';
import { BUTTON_SEARCH_TEXT, INPUT_PLACEHOLDER_TEXT } from './constants';

export const SearchBar = ({ searchValue, onSearchChange, onSearch }: SearchBarProps) => (
    <div className={styles.searchBarContainer}>
        <div className={styles.inputWrapper}>
            <Input
                labelText=""
                placeholderText={INPUT_PLACEHOLDER_TEXT}
                onChange={onSearchChange}
                value={searchValue}
            />
        </div>
        <Button buttonText={BUTTON_SEARCH_TEXT} handleClick={onSearch} />
    </div>
);

interface SearchBarProps {
    searchValue: string;
    onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onSearch: () => void;
}
