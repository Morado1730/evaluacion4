import { Fragment } from 'react'

const Buscador = (props) => {
  return (
    <Fragment>
      <div className="input-group my-3">
        <span className="input-group-text">
          <i className="bi bi-search"></i>
        </span>
        <input type="text"
          className="form-control"
          placeholder="Buscar por nombre o país..."
          value={props.busqueda}
          onChange={(e) => props.onBuscar(e.target.value)}
        />
      </div>
    </Fragment>
  )
}

export default Buscador
