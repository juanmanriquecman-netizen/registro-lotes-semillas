import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [lotes, setLotes] = useState([]);
  const [cultivo, setCultivo] = useState('');
  const [area, setArea] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [eliminando, setEliminando] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/lotes')
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error('No se pudieron consultar los lotes.');
        return respuesta.json();
      })
      .then(setLotes)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  async function registrarLote(evento) {
    evento.preventDefault();
    setGuardando(true);
    setMensaje('');
    setError('');

    try {
      const respuesta = await fetch('/api/lotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cultivo: cultivo.trim(),
          area_m2: Number(area),
          descripcion: descripcion.trim(),
          cantidad: Number(cantidad),
        }),
      });

      const datos = await respuesta.json();
      if (!respuesta.ok) {
        throw new Error(
          typeof datos.detail === 'string'
            ? datos.detail
            : 'Revisa los datos ingresados.'
        );
      }

      setLotes((actuales) => [...actuales, datos]);
      setCultivo('');
      setArea('');
      setDescripcion('');
      setCantidad('');
      setMensaje('Lote registrado correctamente.');
    } catch (e) {
      setError(e.message || 'No se pudo registrar el lote.');
    } finally {
      setGuardando(false);
    }
  }

  async function retirarLote(id) {
    setEliminando(id);
    setMensaje('');
    setError('');

    try {
      const respuesta = await fetch(`/api/lotes/${id}`, { method: 'DELETE' });
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.detail || 'No se pudo retirar el lote.');
      }

      setLotes((actuales) => actuales.filter((lote) => lote.id !== id));
      setMensaje('Lote retirado correctamente.');
    } catch (e) {
      setError(e.message || 'No se pudo retirar el lote.');
    } finally {
      setEliminando(null);
    }
  }

  return (
    <main className="contenedor">
      <section className="tarjeta">
        <h1>Registro de lotes</h1>
        <p>Administra las semillas disponibles en el vivero.</p>

        <form onSubmit={registrarLote}>
          <label htmlFor="cultivo">Nombre del cultivo</label>
          <input
            id="cultivo"
            value={cultivo}
            onChange={(e) => setCultivo(e.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="area">Área en m²</label>
          <input
            id="area"
            type="number"
            min="0.01"
            step="0.01"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            required
          />

          <label htmlFor="descripcion">Descripción del lote</label>
          <textarea
            id="descripcion"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
          />

          <label htmlFor="cantidad">Cantidad de semillas</label>
          <input
            id="cantidad"
            type="number"
            min="1"
            step="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            required
          />

          <button type="submit" disabled={guardando}>
            {guardando ? 'Guardando…' : 'Registrar lote'}
          </button>
        </form>

        {mensaje && <p role="status">{mensaje}</p>}
        {error && <p role="alert">{error}</p>}

        <h2>Inventario ({lotes.length})</h2>

        {cargando ? (
          <p>Cargando lotes…</p>
        ) : lotes.length === 0 ? (
          <p>No hay lotes disponibles.</p>
        ) : (
          <ul>
            {lotes.map((lote) => (
              <li key={lote.id}>
                <h3>{lote.cultivo}</h3>
                <p>Área: {lote.area_m2} m²</p>
                <p>{lote.descripcion}</p>
                <p>Semillas: {lote.cantidad}</p>
                <button
                  type="button"
                  disabled={eliminando === lote.id}
                  onClick={() => retirarLote(lote.id)}
                >
                  {eliminando === lote.id ? 'Retirando…' : 'Retirar lote'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}