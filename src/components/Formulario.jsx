import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';


export default function Formulario({ onLogin }) {
    const [usuario, setUsuario] = useState({
        nombre: '',
        apellido: '',
        edad: '',
    });
    const [error, setError] = useState('');


    const handleChange = (e) => {
        const { name, value } = e.target
        setUsuario((pre) =>
        (
            {
                ...pre,
                [name]: value
            }
        )
        )
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const { nombre, apellido, edad } = usuario;

        if (!nombre || !apellido || !edad) {
            setError('Completa todos los campos');
            return
        }
        if (Number(edad) < 18) {
            setError('Eres menor de edad, no puedes ver gatos')
            return;
        }
        setError('');
        onLogin({ nombre: usuario.nombre, apellido: usuario.apellido });
        setUsuario({ nombre: '', apellido: '', edad: '' });
    }




    return (
        <>
            {error && <Alert variant="danger">{error}</Alert>}
            <form onSubmit={handleSubmit} >
                <label htmlFor="">Nombre </label><br />
                <input
                    type="text"
                    name="nombre"
                    placeholder="ingresa tu nombre"
                    onChange={handleChange}
                    value={usuario.nombre}
                /><br />
                <label htmlFor="">Apellido</label> <br />
                <input type="text"
                    name="apellido"
                    placeholder="ingresa tu apellido"
                    onChange={handleChange}
                    value={usuario.apellido}
                /> <br />
                <label htmlFor="">Edad </label> <br />
                <input type="number"
                    name="edad"
                    placeholder="ingresa tu edad"
                    onChange={handleChange}
                    value={usuario.edad} /> <br />
                <Button type="submit">Ingresar</Button>
            </form>
        </>
    )
}
