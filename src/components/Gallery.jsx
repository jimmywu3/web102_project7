import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Gallery.css';
import { supabase } from '../client';
import chiikawa from '../assets/chiikawa.png';
import hachiware from '../assets/hachiware.png';
import usagi from '../assets/usagi.png';
import momonga from '../assets/momonga.png';
import kurimanju from '../assets/kurimanju.png';
import rakko from '../assets/rakko.png';

const characterImages = {
    chiikawa,
    hachiware,
    usagi,
    momonga,
    kurimanju,
    rakko,
};

const Gallery = () => {
    const [personas, setPersonas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPersonas();
    }, []);

    const fetchPersonas = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('Posts')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching personas:', error);
                setError('Failed to load personas');
            } else {
                setPersonas(data || []);
            }
        } catch (err) {
            console.error('Error:', err);
            setError('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="gallery-container">
                <p>Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="gallery-container">
                <p className="error">{error}</p>
            </div>
        );
    }

    return (
        <div className="gallery-container">
            <h1>Character Gallery</h1>
            {personas.length === 0 ? (
                <p className="no-personas">No characters created yet</p>
            ) : (
                <div className="personas-grid">
                    {personas.map((persona) => (
                        <Link
                            key={persona.id}
                            to={`/gallery/${persona.id}`}
                            className="persona-card-link"
                        >
                            <div className="persona-card">
                                <img
                                    src={characterImages[persona.character]}
                                    alt={persona.character}
                                    className="persona-image"
                                />
                                <div className="persona-info">
                                    <h2>{persona.name}</h2>
                                    <p className="character-name">
                                        {persona.character}
                                    </p>
                                    <p className="mood">
                                        Mood: {persona.emotion}
                                    </p>
                                    <p className="date">
                                        {new Date(
                                            persona.created_at,
                                        ).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Gallery;
