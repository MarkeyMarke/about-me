import { useId } from 'react';
import styles from './__styles__/GenreSelect.module.scss';

interface GenreSelectProps {
    tabs: readonly { id: string; label: string }[];
    selectedId: string;
    onSelect: (id: string) => void;
}

/** Chooses the genre on screens too narrow for the genre tabs. */
export function GenreSelect({ tabs, selectedId, onSelect }: GenreSelectProps) {
    const selectId = useId();

    return (
        <div className={styles.genreSelect}>
            {/* Tied to the select by htmlFor. Nesting the select inside the
                label would add the chosen genre to the select's name. */}
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label className={styles.label} htmlFor={selectId}>
                Genre
            </label>
            <select
                className={styles.select}
                id={selectId}
                value={selectedId}
                onChange={(event) => {
                    onSelect(event.target.value);
                }}
            >
                {tabs.map(({ id, label }) => (
                    <option key={id} value={id}>
                        {label}
                    </option>
                ))}
            </select>
        </div>
    );
}
