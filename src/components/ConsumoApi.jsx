import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';


export default function ConsumoApi({cerrarSesion}) {

  const [listaGatitos, setListaGatitos] = useState([]);


  const consultarApi = async () => {
    try {
      const URL = 'https://api.thecatapi.com/v1/images/search?limit=10';
      const response = await fetch(URL);
      const data = await response.json();
      setListaGatitos(data);
      
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    consultarApi();
  }, [])


  return (
    <div className='flex flex-wrap gap-4' >
      {listaGatitos.map((gatito) =>
        <img className='w-36 h-36' key={gatito?.id} src={gatito?.url} alt="imagen de gatitos" />
      )}
     <div><Button onClick={consultarApi} >Dame 10 gatos nuevos</Button></div> 
     <div><Button onClick={cerrarSesion} ></Button>Cerrar sesion</div> 
    </div>
  )
}
