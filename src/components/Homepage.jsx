import { useState } from 'react';
import './Homepage.css';
import { supabase } from '../client';

const Homepage = () => {
    const characters = [
        'Chiikawa',
        'Hachiware',
        'Usagi',
        'Momonga',
        'KuriManju',
        'Rakko',
    ];

    const [selectedCharacter, setSelectedCharacter] = useState(
        characters[0].toLowerCase(),
    );
    const [name, setName] = useState('');
    const [mood, setMood] = useState('happy');

    const handleSubmit = async () => {
        try {
            const { data, error } = await supabase
                .from('Posts')
                .insert([
                    {
                        name: name,
                        character: selectedCharacter,
                        emotion: mood,
                    },
                ])
                .select();

            if (error) {
                console.error('Error inserting data:', error);
            } else {
                console.log('Data inserted successfully:', data);
                setName('');
                setMood('happy');
                setSelectedCharacter(characters[0].toLowerCase());
            }
        } catch (err) {
            console.error('Error:', err);
        }
    };

    return (
        <div className="home">
            <div className="creator">
                <h1>Create you Chiikwa Persona</h1>
                <img
                    src={`src/assets/${selectedCharacter}.png`}
                    alt={selectedCharacter}
                />
                <div className="name">
                    <p>Enter your Name:</p>
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="mood">
                    <p>Select your Mood:</p>
                    <select
                        value={mood}
                        onChange={(e) => setMood(e.target.value)}
                    >
                        <option value="happy">Happy</option>
                        <option value="sad">Sad</option>
                        <option value="excited">Excited</option>
                        <option value="tired">Tired</option>
                        <option value="sleepy">Sleepy</option>
                        <option value="hungry">Hungry</option>
                    </select>
                </div>
                <ul className="radios">
                    {characters.map((character) => (
                        <li key={character}>
                            <input
                                type="radio"
                                name="characters"
                                id={character.toLowerCase()}
                                value={character.toLowerCase()}
                                checked={
                                    selectedCharacter ===
                                    character.toLowerCase()
                                }
                                onChange={(e) =>
                                    setSelectedCharacter(e.target.value)
                                }
                            />
                            <label htmlFor={character.toLowerCase()}>
                                {character}
                            </label>
                        </li>
                    ))}
                </ul>
                <button onClick={handleSubmit} className="submit-btn">
                    Submit
                </button>
            </div>
        </div>
    );
};

export default Homepage;
