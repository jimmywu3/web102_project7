import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './EditPersona.css';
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

const EditPersona = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const characters = [
        'Chiikawa',
        'Hachiware',
        'Usagi',
        'Momonga',
        'KuriManju',
        'Rakko',
    ];

    const [persona, setPersona] = useState(null);
    const [name, setName] = useState('');
    const [character, setCharacter] = useState('chiikawa');
    const [mood, setMood] = useState('happy');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        fetchPersona();
    }, [id]);

    const fetchPersona = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('Posts')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                console.error('Error fetching persona:', error);
                setError('Persona not found');
            } else {
                setPersona(data);
                setName(data.name);
                setCharacter(data.character);
                setMood(data.emotion);
            }
        } catch (err) {
            console.error('Error:', err);
            setError('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        try {
            setError(null);
            setSuccess(false);
            const { error } = await supabase
                .from('Posts')
                .update({
                    name: name,
                    character: character,
                    emotion: mood,
                })
                .eq('id', id);

            if (error) {
                console.error('Error updating persona:', error);
                setError('Failed to update persona');
            } else {
                setSuccess(true);
                setTimeout(() => {
                    setSuccess(false);
                }, 2000);
            }
        } catch (err) {
            console.error('Error:', err);
            setError('An error occurred');
        }
    };

    const handleDelete = async () => {
        if (
            !window.confirm(
                'Are you sure you want to delete this character? This cannot be undone.',
            )
        ) {
            return;
        }

        try {
            setDeleting(true);
            setError(null);
            const { error } = await supabase
                .from('Posts')
                .delete()
                .eq('id', id);

            if (error) {
                console.error('Error deleting persona:', error);
                setError('Failed to delete persona');
                setDeleting(false);
            } else {
                navigate('/gallery');
            }
        } catch (err) {
            console.error('Error:', err);
            setError('An error occurred');
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="edit-container">
                <p>Loading...</p>
            </div>
        );
    }

    if (!persona) {
        return (
            <div className="edit-container">
                <p className="error">{error || 'Persona not found'}</p>
                <Link to="/gallery" className="back-link">
                    Back to Gallery
                </Link>
            </div>
        );
    }

    return (
        <div className="edit-container">
            <Link to={`/gallery/${id}`} className="back-button">
                ← Back to Character
            </Link>

            <div className="edit-card">
                <h1>Edit {persona.name}</h1>

                {error && <div className="error-message">{error}</div>}
                {success && (
                    <div className="success-message">
                        Character updated successfully!
                    </div>
                )}

                <div className="form-section">
                    <div className="form-group">
                        <label htmlFor="name">Character Name:</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter name"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="character">Character Type:</label>
                        <select
                            id="character"
                            value={character}
                            onChange={(e) => setCharacter(e.target.value)}
                        >
                            {characters.map((char) => (
                                <option key={char} value={char.toLowerCase()}>
                                    {char}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="mood">Mood:</label>
                        <select
                            id="mood"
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
                </div>

                <div className="preview-section">
                    <h2>Preview:</h2>
                    <div className="preview-card">
                        <img
                            src={characterImages[character]}
                            alt={character}
                            className="preview-image"
                        />
                        <div className="preview-info">
                            <p className="preview-name">{name}</p>
                            <p className="preview-character">{character}</p>
                            <p className="preview-mood">Mood: {mood}</p>
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        onClick={handleUpdate}
                        className="save-button"
                        disabled={deleting}
                    >
                        Save Changes
                    </button>
                    <button
                        onClick={handleDelete}
                        className="delete-button"
                        disabled={deleting}
                    >
                        {deleting ? 'Deleting...' : 'Delete Character'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditPersona;
