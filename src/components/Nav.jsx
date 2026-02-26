import React from 'react'
import { Link } from 'react-router-dom'

export const Nav = ({usuario}) => {
  return (
    <div>
      <Link className="text-decoration-none" to={"/"}>
        login
      </Link>

      {usuario && (
        <Link className="text-decoration-none" to={"/gatos"}>
          gatos
        </Link>
      )}

      <Link className="text-decoration-none" to={"/contacto"}>
        contacto
      </Link>
    </div>
  );
}
