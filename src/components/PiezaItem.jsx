const colorEstado = {
  Malo: 'bg-danger',
  Regular: 'bg-warning text-dark',
  Bueno: 'bg-info text-dark',
  Excelente: 'bg-success'
}

const colorTipo = {
  Moneda: 'bg-primary',
  Billete: 'bg-secondary'
}

const PiezaItem = ({ pieza, onEditar, onEliminar }) => {
  return (
    <tr>
      <td>{pieza.nombre}</td>
      <td>
        <span className={`badge ${colorTipo[pieza.tipo]}`}>
          {pieza.tipo}
        </span>
      </td>
      <td>{pieza.pais}</td>
      <td>{pieza.anio}</td>
      <td>USD {pieza.valor}</td>
      <td>
        <span className={`badge ${colorEstado[pieza.estado]}`}>
          {pieza.estado}
        </span>
        {pieza.estado === 'Malo' && (
          <div className="text-danger small mt-1">
            <i className="bi bi-exclamation-triangle-fill me-1"></i>
            Necesita restauración
          </div>
        )}
      </td>
      <td className="text-center">
        <button className="btn btn-sm btn-outline-primary me-2" onClick={onEditar}>
          <i className="bi bi-pencil-fill"></i>
        </button>
        <button className="btn btn-sm btn-outline-danger" onClick={onEliminar}>
          <i className="bi bi-trash-fill"></i>
        </button>
      </td>
    </tr>
  )
}

export default PiezaItem
