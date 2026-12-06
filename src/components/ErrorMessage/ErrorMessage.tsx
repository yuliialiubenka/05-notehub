import css from './ErrorMessage.module.css';

export default function ErrorMessage() {
    return <p className={css.text}>There was an error loading notes, please try again...</p>;
}
