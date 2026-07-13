import { useState, useEffect, Fragment } from 'react'
import PiezaForm from './PiezaForm'
import PiezaItem from './PiezaItem'
import Buscador from './Buscador'
import Paginacion from './Paginacion'

const PiezaList = () => {
  const [piezas, setPiezas] = useState(() => {
    const almacenadas = localStorage.getItem('inventario_numismatico')
    return almacenadas ? JSON.parse(almacenadas) : []
  })
  
  const [piezaEditar, setPiezaEditar] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  const limitePorPagina = 5

  useEffect(() => {
    localStorage.setItem('inventario_numismatico', JSON.stringify(piezas))
  }, [piezas])

  const guardarPieza = (piezaData) => {
    if (piezaData.id) {
      setPiezas((prev) =>
        prev.map((p) => (p.id === piezaData.id ? piezaData : p))
      )
      setPiezaEditar(null)
    } else {
      const nueva = {
        ...piezaData,
        id: Date.now().toString()
      }
      setPiezas((prev) => [...prev, nueva])
    }
  }

  const eliminarPieza = (id) => {
    setPiezas((prev) => prev.filter((p) => p.id !== id))
    if (piezaEditar && piezaEditar.id === id) {
      setPiezaEditar(null)
    }
  }

  const piezasFiltradas = piezas.filter((p) => {
    const termino = busqueda.toLowerCase().trim()
    return (
      p.nombre.toLowerCase().includes(termino) ||
      p.pais.toLowerCase().includes(termino)
    )
  })

  const totalPaginas = Math.max(1, Math.ceil(piezasFiltradas.length / limitePorPagina))
  const paginaSegura = paginaActual > totalPaginas ? totalPaginas : paginaActual
  const inicio = (paginaSegura - 1) * limitePorPagina
  const piezasVisibles = piezasFiltradas.slice(inicio, inicio + limitePorPagina)

  const AlertaColeccion = () => {
    const total = piezas.length
    const defectuosas = piezas.filter((p) => p.estado === 'Malo').length

    if (total === 0) {
      return <div className="alert alert-info text-center mt-3">Aún no tienes piezas registradas</div>
    }
    if (defectuosas > 0) {
      return (
        <div className="alert alert-danger text-center mt-3">
          Tienes {defectuosas} piezas en mal estado
        </div>
      )
    }
    if (total <= 5) {
      return (
        <div className="alert alert-success text-center mt-3">
          Tu colección tiene {total} piezas registradas
        </div>
      )
    }
    return (
      <div className="alert alert-warning text-center mt-3">
        Tu colección va creciendo, ya tienes {total} piezas
      </div>
    )
  }

  return (
    <Fragment>
      <div className="container py-4">
        <h1 className="display-5 text-center fw-bold mb-4">
          Catálogo de Colección Numismática
        </h1>

        <div className="row">
          <div className="col-12">
            <PiezaForm
              onGuardar={guardarPieza}
              piezaEditar={piezaEditar}
              piezas={piezas}
              onCancelar={() => setPiezaEditar(null)}
            />
          </div>
        </div>

        <AlertaColeccion />

        <div className="row mt-4">
          <div className="col-12">
            <Buscador busqueda={busqueda} onBuscar={(val) => { setBusqueda(val); setPaginaActual(1); }} />

            <div className="card shadow-sm mt-3">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>Nombre</th>
                      <th>Tipo</th>
                      <th>País</th>
                      <th>Año</th>
                      <th>Valor</th>
                      <th>Estado</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {piezasVisibles.length > 0 ? (
                      piezasVisibles.map((pieza) => (
                        <PiezaItem
                          key={pieza.id}
                          pieza={pieza}
                          onEditar={() => setPiezaEditar(pieza)}
                          onEliminar={() => eliminarPieza(pieza.id)}
                        />
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-4 text-muted">
                          No se encontraron piezas en el inventario.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4">
              <Paginacion
                paginaActual={paginaSegura}
                totalPaginas={totalPaginas}
                onCambiarPagina={(pag) => setPaginaActual(pag)}
              />
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  )
}

export default PiezaList
