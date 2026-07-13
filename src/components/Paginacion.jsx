import { Fragment } from 'react'

const Paginacion = (props) => {
  const paginas = []
  for (let i = 1; i <= props.totalPaginas; i++) {
    paginas.push(i)
  }

  return (
    <Fragment>
      <nav>
        <ul className="pagination justify-content-center">

          <li className={`page-item ${props.paginaActual === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => props.onCambiarPagina(props.paginaActual - 1)}>
              Anterior
            </button>
          </li>

          {paginas.map((pagina) => (
            <li key={pagina} className={`page-item ${props.paginaActual === pagina ? 'active' : ''}`}>
              <button className="page-link" onClick={() => props.onCambiarPagina(pagina)}>
                {pagina}
              </button>
            </li>
          ))}

          <li className={`page-item ${props.paginaActual === props.totalPaginas ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => props.onCambiarPagina(props.paginaActual + 1)}>
              Siguiente
            </button>
          </li>

        </ul>
      </nav>
    </Fragment>
  )
}

export default Paginacion
     