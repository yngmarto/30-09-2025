import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Seccion from './Seccion'
import { AgregarProducto } from './AgregarProducto'
import { NotFound } from './NotFound'
import { EditarProducto } from './EditarProducto'

export const Routing = () => {
    return (
        <Routes>
            <Route path='/' element={<Seccion/>}/>
            <Route path='/AgregarProducto' element={<AgregarProducto/>}/>
            <Route path='*' element={<NotFound/>}/>
            <Route path='/EditarProducto/:id' element={<EditarProducto/>}/>
        </Routes>
    )
}
