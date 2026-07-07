
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

export default function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    axios
      .get('https://rickandmortyapi.com/api/character')
      .then((response) => {
        setCharacters(response.data.results);
      })
      .catch((error) => 
        console.error(error)
      );
  }, []);

  return (
    <div className="container">
      <h1>Rick and Morty</h1>

      <div className="card-container">
        {characters.map((character) => (
          <div className="card" key={character.id}>
            <div className="card-image">
              <img className="card-image-el" src={character.image} alt={character.name} />
            </div>

            <div className="card-description">
              <h4 className="card-description-title">{character.name}</h4>
              <span className= "card-gender">{character.gender}</span>
              <span className= "card-status">{character.status}</span>
              <span className= "card-species">{character.species}</span>
              <span className= "card-type">{character.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

