import React from 'react';

interface ResultProps {
    word: string;
    positions: number[];
}

const Result: React.FC<ResultProps> = ({ word, positions }) => {
    return (
        <div>
            {positions.length > 0 ? (
                <div>
                    <h3>La palabra "{word}" sí existe.</h3>
                    <p>Posiciones: {positions.join(', ')}</p>
                </div>
            ) : (
                <h3>La palabra "{word}" no se encontró.</h3>
            )}
        </div>
    );
};

export default Result;


