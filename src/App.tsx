import React, { useState } from 'react';
import './App.css';
import SearchForm from './components/SearchForm';
import Result from './components/Results';

const CalculadoraPalabras: React.FC = () => {
    const [word, setWord] = useState('');
    const [positions, setPositions] = useState<number[]>([]);

    
    const manejarBusqueda = (palabraEncontrada: string, posicionesEncontradas: number[]) => {
        setWord(palabraEncontrada);
        setPositions(posicionesEncontradas);
    };

    return (
        <div className="app-container">
            <h1>Búsqueda de Palabra</h1>
            <SearchForm alBuscar={manejarBusqueda} />
            <div className="result-container">
                <Result word={word} positions={positions} />
            </div>
        </div>
    );
};

export default CalculadoraPalabras;


