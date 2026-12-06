import SubNav from './SubNav.jsx';
import TituloPagina from './TituloPagina.jsx';
import './CabeceraFija.css';

// Uso: <CabeceraFija grupo="proyectos" titulo="proyectos" tituloClassName="rama-title" />
// "linea" agrega la línea fina debajo del título (alineada con la grilla).
// Lo que se pase como hijo (ej. los filtros) también queda fijo, debajo del título.
// "grupo" es opcional: sin grupo no se muestra el SubNav (ej. novedades).
function CabeceraFija({ grupo, titulo, tituloClassName, linea = false, children }) {
  return (
    <div className={`cabecera-fija ${linea ? 'con-linea' : ''}`}>
      {grupo && <SubNav grupo={grupo} />}
      <TituloPagina className={tituloClassName}>{titulo}</TituloPagina>
      {children}
    </div>
  );
}

export default CabeceraFija;