import { useState, useEffect } from 'react'

const tiposPieza = ['Moneda', 'Billete']
const estadosConservacion = ['Malo', 'Regular', 'Bueno', 'Excelente']

const valoresIniciales = {
  nombre: '',
  tipo: 'Moneda',
  pais: '',
  anio: '',
  valor: '',
  estado: 'Bueno'
}

const PiezaForm = ({ piezaEditar, piezas, onGuardar, onCancelar }) => {
  const [form, setForm] = useState(valoresIniciales)
  const [errores, setErrores] = useState({})

  useEffect(() => {
    if (piezaEditar) {
      setForm(piezaEditar)
    } else {
      setForm(valoresIniciales)
    }
    setErrores({})
  }, [piezaEditar])

  const cambiarInput = (e) => {
    const { name, value } = e.target

    if ((name === 'nombre' || name === 'pais') && !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(value)) {
      return
    }

    if ((name === 'anio' || name === 'valor') && !/^[0-9.,]*$/.test(value)) {
      return
    }

    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validar = () => {
    const nuevosErrores = {}
    const anioActual = new Date().getFullYear()

    if (!form.nombre.trim()) nuevosErrores.nombre = 'Ingrese el nombre de la pieza.'
    if (!form.pais.trim()) nuevosErrores.pais = 'Ingrese el país de origen.'
    
    if (form.anio === '' || Number(form.anio) <= 0) {
      nuevosErrores.anio = 'Ingrese un año válido.'
    } else if (Number(form.anio) > anioActual) {
      nuevosErrores.anio = 'El año no puede ser mayor al actual.'
    }

    if (form.valor === '' || Number(form.valor) <= 0) {
      nuevosErrores.valor = 'El valor estimado debe ser mayor que 0.'
    }

    const idActual = piezaEditar ? piezaEditar.id : null
    const duplicada = piezas.some(
      (p) =>
        p.id !== idActual &&
        p.nombre.trim().toLowerCase() === form.nombre.trim().toLowerCase() &&
        Number(p.anio) === Number(form.anio)
    )
    if (duplicada) {
      nuevosErrores.nombre = 'Ya existe una pieza con el mismo nombre y año.'
    }

    return nuevosErrores
  }

  const enviarFormulario = (e) => {
    e.preventDefault()

    const nuevosErrores = validar()
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
    }

    onGuardar({
      ...form,
      id: piezaEditar ? piezaEditar.id : null,
      anio: Number(form.anio),
      valor: Number(form.valor)
    })

    setForm(valoresIniciales)
    setErrores({})
  }

  return (
    <form className="card card-body my-4" onSubmit={enviarFormulario}>
      <h5 className="mb-3">
        {piezaEditar ? 'Editar pieza' : 'Registrar nueva pieza'}
      </h5>

      {form.estado === 'Malo' && (
        <div className="alert alert-warning d-flex align-items-center">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Esta pieza requiere restauración o cuidados especiales.
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Nombre de la pieza</label>
          <input type="text"
            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
            name="nombre"
            value={form.nombre}
            onChange={cambiarInput}
            placeholder="Ej: Moneda de plata"
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">País de origen</label>
          <input type="text"
            className={`form-control ${errores.pais ? 'is-invalid' : ''}`}
            name="pais"
            value={form.pais}
            onChange={cambiarInput}
            placeholder="Ej: Chile"
          />
          {errores.pais && <div className="invalid-feedback">{errores.pais}</div>}
        </div>

        <div className="col-md-3">
          <label className="form-label">Tipo</label>
          <select className="form-select" name="tipo" value={form.tipo} onChange={cambiarInput}>
            {tiposPieza.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Año de emisión</label>
          <input type="number"
            className={`form-control ${errores.anio ? 'is-invalid' : ''}`}
            name="anio"
            value={form.anio}
            onChange={cambiarInput}
            placeholder="Ej: 1990"
          />
          {errores.anio && <div className="invalid-feedback">{errores.anio}</div>}
        </div>

        <div className="col-md-3">
          <label className="form-label">Valor estimado (USD)</label>
          <input type="number"
            className={`form-control ${errores.valor ? 'is-invalid' : ''}`}
            name="valor"
            value={form.valor}
            onChange={cambiarInput}
            placeholder="Ej: 25"
            step="0.1"
          />
          {errores.valor && <div className="invalid-feedback">{errores.valor}</div>}
        </div>

        <div className="col-md-3">
          <label className="form-label">Estado de conservación</label>
          <select className="form-select" name="estado" value={form.estado} onChange={cambiarInput}>
            {estadosConservacion.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-3">
        <button type="submit" className="btn btn-primary me-2">
          <i className="bi bi-plus-circle-fill me-1"></i>
          {piezaEditar ? 'Guardar cambios' : 'Agregar pieza'}
        </button>

        {piezaEditar && (
          <button type="button" className="btn btn-secondary" onClick={onCancelar}>
            <i className="bi bi-x-circle-fill me-1"></i>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default PiezaForm
