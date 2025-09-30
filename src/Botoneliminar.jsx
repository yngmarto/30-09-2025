import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Alerta from './Alerta';
import AlertaEliminar from './AlertaEliminar';
import { NavLink } from 'react-router-dom';

export default function IconButtons() {
  return (
    <div style={{ display: "flex", flexDirection: "row", justifyContent: "end" }}>
      <AlertaEliminar />
    </div>
  );
}

