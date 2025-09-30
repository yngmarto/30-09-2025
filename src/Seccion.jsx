import './App.css';
import * as React from 'react';
import BotonBasico from './BotonBasico';
import Botoneliminar from './Botoneliminar';
import BotonEditar from './BotonEditar';
import { IconButton } from '@mui/material';
import AlertaAñadir from './AlertaAñadir';
import { NavLink } from 'react-router-dom';
import juegos from './DataJuegos'; // <-- Importa los datos

export default function Seccion() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ flex: 1 }}></div>
        <h1 style={{ flex: 2, textAlign: 'center', fontFamily: 'Arial, sans-serif', fontSize: '40px', color: '#5dafdfff', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>SteamLite</h1>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', marginRight: '20px' }}>
          <AlertaAñadir />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {juegos.map(juego => (
          <div
            key={juego.id}
            className={`contenedor_producto_${juego.id}`}
            style={{ display: 'flex', border: '2px solid rgba(255, 255, 255, 1)', flex: '1 1 360px', backgroundColor: '#000000ff' }}
          >
            <div style={{ width: "50%", height: "290px" }}>
              <img
                style={{ width: "100%", height: "106%", objectFit: "cover" }}
                src={juego.imagen}
                alt={juego.nombre}
              />
            </div>
            <div style={{ width: "60%", height: "290px", display: "flex", flexDirection: "column", padding: "10px" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginBottom: "10px" }}>
                <IconButton aria-label="edit" component={NavLink} to={`/EditarProducto/${juego.id}`}>
                  <BotonEditar />
                </IconButton>
                <Botoneliminar />
              </div>
              <h2>{juego.precio}</h2>
              <p>{juego.descripcion}</p>
              <div style={{ marginTop: "auto" }}>
                <BotonBasico isDisabled={juego.isDisabled} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
