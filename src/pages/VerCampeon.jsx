import { useState, useEffect } from 'react';
import { Container, Spinner } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { SeccionSkins } from '../components/organisms/SeccionSkins';

const API_URL = import.meta.env.VITE_API_URL || 'https://summonercloset-api.onrender.com/api';
const BASE_URL = import.meta.env.BASE_URL || '/';

const conBaseUrl = (ruta) => {
    if (!ruta) return '';
    if (ruta.startsWith('http://') || ruta.startsWith('https://')) return ruta;
    return `${BASE_URL}${ruta.replace(/^\/+/, '')}`;
};

export function VerCampeon() {
    const { id } = useParams();
    const [champion, setChampion] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let activo = true;
        setCargando(true);
        setError(null);

        Promise.all([
            fetch(`${API_URL}/campeones/${id}`).then((res) => {
                if (!res.ok) throw new Error('Campeón no encontrado');
                return res.json();
            }),
            fetch(`${API_URL}/campeones/${id}/skins`).then((res) => {
                if (!res.ok) throw new Error('Error al cargar las skins');
                return res.json();
            }),
        ])
            .then(([campeonData, skinsData]) => {
                if (!activo) return;
                const skinsNormalizadas = skinsData.map((skin) => ({
                    ...skin,
                    image: conBaseUrl(skin.image),
                    chromas: Array.isArray(skin.chromas)
                        ? skin.chromas.map((chroma) => ({
                              ...chroma,
                              image: conBaseUrl(chroma.image),
                          }))
                        : [],
                }));
                setChampion({ ...campeonData, skins: skinsNormalizadas });
            })
            .catch((err) => {
                if (activo) setError(err.message);
            })
            .finally(() => {
                if (activo) setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [id]);

    if (cargando) {
        return (
            <main className="flex-grow-1 py-5 text-center">
                <Spinner animation="border" variant="warning" />
            </main>
        );
    }

    if (error || !champion) {
        return (
            <main className="flex-grow-1 py-5 text-center text-white">
                <Container>
                    <p>{error || 'No se encontró el campeón.'}</p>
                    <Link to="/" className="btn btn-outline-warning">
                        Volver a campeones
                    </Link>
                </Container>
            </main>
        );
    }

    return (
        <main className="flex-grow-1 py-4">
            <Container>
                <div className="mb-4">
                    <h1 style={{ fontFamily: 'BeaufortLoL, serif', color: '#fcb674' }}>
                        Skins de {champion.name}
                    </h1>
                </div>
                <SeccionSkins skins={champion.skins} />
            </Container>
        </main>
    );
}

export default VerCampeon;