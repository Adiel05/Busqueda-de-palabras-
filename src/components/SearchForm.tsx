import React, { useState } from 'react';

interface SearchFormProps {
    alBuscar: (word: string, positions: number[]) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ alBuscar }) => {
    const [text, setText] = useState('');
    const [word, setWord] = useState('');

    const manejarBusqueda = (e: React.FormEvent) => {
        e.preventDefault();

     
        const words = text.split(/\s+/);
        words.sort(); 

       
        const positions: number[] = [];
        let left = 0;
        let right = words.length - 1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (words[mid] === word) {
                
                for (let i = 0; i < words.length; i++) {
                    if (words[i] === word) positions.push(i + 1);
                }
                break;
            } else if (words[mid] < word) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        alBuscar(word, positions);
    };

    return (
        <form onSubmit={manejarBusqueda}>
            <div>
                <label>Párrafo:</label><br />
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={4}
                />
            </div>
            <div>
                <label>Palabra a buscar:</label><br />
                <input
                    type="text"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                />
            </div>
            <button type="submit">Buscar</button>
        </form>
    );
};

export default SearchForm;
