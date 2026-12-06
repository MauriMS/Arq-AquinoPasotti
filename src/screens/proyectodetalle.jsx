import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './proyectodetalle.css';
import { proyectos } from '../Data/proyectos';
import { useLanguage } from '../Traduccion/languagecontext.jsx';

function ProyectoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, field } = useLanguage();
  const proyecto = proyectos.find((p) => p.id === id);
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const thumbRefs = useRef([]);
  const lightboxThumbRefs = useRef([]);

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    lightboxThumbRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [index]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e) => {
      const cant = proyecto?.imagenes?.length || 0;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % cant);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + cant) % cant);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, proyecto]);

  if (!proyecto) {
    return (
      <div className="detalle-page">
        <div className="detalle-info">
          <button className="detalle-back" onClick={() => navigate('/proyectos')}>
            &larr; {t('detalle.volver')}
          </button>
          <p>{t('detalle.noEncontrado')}</p>
        </div>
      </div>
    );
  }

  const total = proyecto.imagenes.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Se guardan los valores para poder ocultar los campos que vienen vacíos
  const ubicacion = field(proyecto, 'ubicacion');
  const cliente = field(proyecto, 'cliente');
  const colaboracion = field(proyecto, 'colaboracion') || proyecto.colaboracion;
  const memoria = field(proyecto, 'memoria');
  // si falta la clave 'detalle.colaboracion' en las traducciones, usa un texto por defecto
  const etiquetaTraducida = t('detalle.colaboracion');
  const etiquetaColaboracion =
    !etiquetaTraducida || etiquetaTraducida === 'detalle.colaboracion'
      ? 'colaboración:'
      : etiquetaTraducida;
  // algunos proyectos tienen superficieTerreno_en; si no, se usa el valor base
  const superficieTerreno =
    field(proyecto, 'superficieTerreno') || proyecto.superficieTerreno;

  return (
    <div className="detalle-page">
      <div className="detalle-carousel">
        <img
          src={proyecto.imagenes[index]}
          alt={`${field(proyecto, 'nombre')} ${index + 1}`}
          className="detalle-carousel-img detalle-carousel-img-clickable"
          onClick={() => setLightboxOpen(true)}
        />

        {total > 1 && (
          <>
            <button className="detalle-carousel-btn prev" onClick={prev} aria-label="Anterior">
              &#8249;
            </button>
            <button className="detalle-carousel-btn next" onClick={next} aria-label="Siguiente">
              &#8250;
            </button>

            <span className="detalle-carousel-counter">
              {index + 1} / {total}
            </span>

            <div className="detalle-thumbs">
              {proyecto.imagenes.map((img, i) => (
                <img
                  key={i}
                  ref={(el) => (thumbRefs.current[i] = el)}
                  src={img}
                  alt=""
                  className={`detalle-thumb ${i === index ? 'active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="detalle-info">
        <div className="detalle-info-header">
          <button className="detalle-back" onClick={() => navigate('/proyectos')}>
            &larr; {t('detalle.volver')}
          </button>

          <h1 className="detalle-titulo">{field(proyecto, 'nombre')}</h1>
        </div>

        <div className="detalle-info-scroll">
        {ubicacion && (
          <p className="detalle-field">
            <strong>{t('detalle.ubicacion')}</strong> {ubicacion}
          </p>
        )}

        {superficieTerreno && (
          <p className="detalle-field">
            <strong>{t('detalle.superficieLote')}</strong> {superficieTerreno}
          </p>
        )}

        {proyecto.superficieConstruida && (
          <p className="detalle-field">
            <strong>{t('detalle.superficie')}</strong> {proyecto.superficieConstruida}
          </p>
        )}

        {proyecto.anio && (
          <p className="detalle-field">
            <strong>{t('detalle.anio')}</strong> {proyecto.anio}
          </p>
        )}

        {cliente && (
          <p className="detalle-field">
            <strong>{t('detalle.cliente')}</strong> {cliente}
          </p>
        )}

        {colaboracion && (
          <p className="detalle-field">
            <strong>{etiquetaColaboracion}</strong> {colaboracion}
          </p>
        )}

        {memoria && (
          <>
            <h2 className="detalle-memoria-title">{t('detalle.memoria')}</h2>
            <div className="detalle-memoria">
              <p>{memoria}</p>
            </div>
          </>
        )}
        </div>
      </div>

      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar"
          >
            &times;
          </button>

          <span className="lightbox-counter">
            {index + 1} / {total}
          </span>

          <img
            src={proyecto.imagenes[index]}
            alt={`${field(proyecto, 'nombre')} ${index + 1}`}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          {total > 1 && (
            <>
              <button
                className="lightbox-btn prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Anterior"
              >
                &#8249;
              </button>
              <button
                className="lightbox-btn next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Siguiente"
              >
                &#8250;
              </button>

              <div className="lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
                {proyecto.imagenes.map((img, i) => (
                  <img
                    key={i}
                    ref={(el) => (lightboxThumbRefs.current[i] = el)}
                    src={img}
                    alt=""
                    className={`lightbox-thumb ${i === index ? 'active' : ''}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ProyectoDetalle;