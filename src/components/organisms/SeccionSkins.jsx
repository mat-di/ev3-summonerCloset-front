import { useState, useRef } from 'react';
import { TarjetaSkin } from '../molecules/TarjetaSkin';
import '../../styles/organisms/SeccionSkins.css';

export function SeccionSkins({ skins }) {
    const [selectedSkin, setSelectedSkin] = useState(null);
    const [selectedChroma, setSelectedChroma] = useState(null);
    const panelRef = useRef(null);

    const handleSelectSkin = (skin) => {
        setSelectedSkin(skin);
        setSelectedChroma(null);

        setTimeout(() => {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    };

    const handleCerrar = () => {
        setSelectedSkin(null);
        setSelectedChroma(null);
    };

    const imagenMostrada = selectedChroma ? selectedChroma.image : selectedSkin?.image;
    const tituloMostrado = selectedChroma
        ? `${selectedSkin.name} (${selectedChroma.name})`
        : selectedSkin?.name;

    return (
        <section className="campeones mb-5">
            <h2>Skins</h2>
            <div className="campeones-tarjetas">
                {skins.map((skin) => (
                    <TarjetaSkin
                        key={skin.id}
                        name={skin.name}
                        image={skin.image}
                        onClick={() => handleSelectSkin(skin)}
                    />
                ))}
            </div>

            {selectedSkin && (
                <div ref={panelRef} className="skin-detalle-panel">
                    <button
                        className="btn btn-sm btn-outline-light float-end"
                        onClick={handleCerrar}
                    >
                        Cerrar
                    </button>

                    <h3 className="skin-detalle-titulo">
                        {tituloMostrado}
                    </h3>

                    <div className="row mt-3">
                        <div className="col-md-6 text-center">
                            <img
                                src={imagenMostrada}
                                alt={tituloMostrado}
                                className="img-fluid rounded shadow skin-imagen-splash"
                            />
                        </div>

                        <div className="col-md-6 Detalles">
                            <h5>Cromas</h5>
                            {selectedSkin.chromas && selectedSkin.chromas.length > 0 ? (
                                <div className="d-flex flex-wrap gap-3 mt-2 mb-4">
                                    {selectedSkin.chromas.map((chroma) => {
                                        const activo = selectedChroma?.id === chroma.id;
                                        return (
                                            <div
                                                key={chroma.id}
                                                onClick={() =>
                                                    setSelectedChroma(activo ? null : chroma)
                                                }
                                                className={`text-center p-2 rounded ${
                                                    activo ? 'border border-warning' : 'border border-secondary'
                                                }`}
                                                style={{ cursor: 'pointer', width: '95px' }}
                                            >
                                                <img
                                                    src={chroma.image}
                                                    alt={chroma.name}
                                                    className="img-fluid rounded mb-1"
                                                />
                                                <small className="d-block text-white">
                                                    {chroma.name}
                                                </small>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-secondary mb-4">
                                    Esta skin no tiene cromas disponibles.
                                </p>
                            )}

                            <h5>Habilidades In-Game</h5>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default SeccionSkins;