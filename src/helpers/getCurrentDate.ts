import { addZeroAtTheBeginning } from './addZeroAtTheBeginning';

export const getCurrentDate = () => {
    const currentDate = new Date();

    return `${addZeroAtTheBeginning(currentDate.getDate())}/${addZeroAtTheBeginning(currentDate.getMonth() + 1)}/${currentDate.getFullYear()}`;
};