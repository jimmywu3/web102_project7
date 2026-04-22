import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './PersonaDetail.css';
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

const PersonaDetail = () => {
    const { id } = useParams();
    const [persona, setPersona] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
            <div className="detail-container">
                <p>Loading...</p>
            </div>
        );
    }

    if (error || !persona) {
        return (
            <div className="detail-container">
                <p className="error">{error || 'Persona not found'}</p>
                <Link to="/gallery" className="back-link">
                    Back to Gallery
                </Link>
            </div>
        );
    }

    return (
        <div className="detail-container">
            <Link to="/gallery" className="back-button">
                ← Back to Gallery
            </Link>

            <div className="detail-card">
                <div className="detail-image-section">
                    <img
                        src={characterImages[persona.character]}
                        alt={persona.character}
                        className="detail-image"
                    />
                </div>

                <div className="detail-info">
                    <h1 className="detail-name">{persona.name}</h1>

                    <div className="detail-attributes">
                        <div className="attribute">
                            <span className="attribute-label">Character:</span>
                            <span className="attribute-value">
                                {persona.character}
                            </span>
                        </div>

                        <div className="attribute">
                            <span className="attribute-label">Mood:</span>
                            <span className="attribute-value">
                                {persona.emotion}
                            </span>
                        </div>

                        <div className="attribute">
                            <span className="attribute-label">Created:</span>
                            <span className="attribute-value">
                                {new Date(
                                    persona.created_at,
                                ).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </span>
                        </div>

                        <div className="attribute">
                            <span className="attribute-label">ID:</span>
                            <span className="attribute-value">
                                {persona.id}
                            </span>
                        </div>
                    </div>

                    <div className="detail-actions">
                        <Link
                            to={`/gallery/${persona.id}/edit`}
                            className="edit-button"
                        >
                            Edit Character
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonaDetail;
