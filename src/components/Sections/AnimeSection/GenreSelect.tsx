import { useId } from 'react';
import styles from './__styles__/GenreSelect.module.scss';

/** Props for {@link GenreSelect} */
interface GenreSelectProps {
    /** The genres to choose from, in the order they're listed */
    tabs: readonly { id: string; label: string }[];
    /** The id of the genre being shown */
    selectedId: string;
    /** Called with a genre's id when it's chosen */
    onSelect: (id: string) => void;
}

/** Chooses the genre on screens too narrow for the genre tabs. */
export function GenreSelect({ tabs, selectedId, onSelect }: GenreSelectProps) {
    const genreSelectId = useId();

    return (
        <div className={styles.genreSelect}>
            {/* Tied to the select by htmlFor. Nesting the select inside the
                label would add the chosen genre to the select's name. */}
            <label className={styles.label} htmlFor={genreSelectId}>
                Genre
            </label>
            <select
                className={styles.select}
                id={genreSelectId}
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
