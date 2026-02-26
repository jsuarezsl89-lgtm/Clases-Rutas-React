import React from 'react'

export const Contacto = ({usuario}) => {
  return (
    <div>{usuario ?(
        <p>usuario activo{usuario.nombre}</p>
    ):(
        <p>Necesitas iniciar sesion</p>
    )}</div>
  )
}
