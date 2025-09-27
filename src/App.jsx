import { useState } from 'react'
import reactLogo from './assets/react.svg'
import appLogo from '/favicon.svg'
import PWABadge from './PWABadge.jsx'
import './App.css'


const SIGNOS = [
  {
    signo: "Acuario", inicio: [20, 1], fin: [18, 2], img: "/signos/acuario.png",
    recomendacion: "Hoy tu creatividad será tu mejor aliada, escucha tus ideas."
  },
  {
    signo: "Piscis", inicio: [19, 2], fin: [20, 3], img: "/signos/piscis.png",
    recomendacion: "Confía en tu intuición y dedica un tiempo a relajarte."
  },
  {
    signo: "Aries", inicio: [21, 3], fin: [19, 4], img: "/signos/aries.png",
    recomendacion: "Este es tu mes de suerte, aprovecha para iniciar nuevos proyectos."
  },
  {
    signo: "Tauro", inicio: [20, 4], fin: [20, 5], img: "/signos/tauro.png",
    recomendacion: "La paciencia será tu mejor arma, evita tomar decisiones apresuradas."
  },
  {
    signo: "Géminis", inicio: [21, 5], fin: [20, 6], img: "/signos/geminis.png",
    recomendacion: "La comunicación será clave, expresa lo que piensas claramente."
  },
  {
    signo: "Cáncer", inicio: [21, 6], fin: [22, 7], img: "/signos/cancer.png",
    recomendacion: "Dedica tiempo a tu familia y escucha a tu corazón."
  },
  {
    signo: "Leo", inicio: [23, 7], fin: [22, 8], img: "/signos/leo.png",
    recomendacion: "Tu liderazgo brillará, pero recuerda compartir con los demás."
  },
  {
    signo: "Virgo", inicio: [23, 8], fin: [22, 9], img: "/signos/virgo.png",
    recomendacion: "Tu orden y disciplina te abrirán puertas importantes."
  },
  {
    signo: "Libra", inicio: [23, 9], fin: [22, 10], img: "/signos/libra.png",
    recomendacion: "Busca el equilibrio en tus decisiones y cuida tus relaciones."
  },
  {
    signo: "Escorpio", inicio: [23, 10], fin: [21, 11], img: "/signos/escorpio.png",
    recomendacion: "Tu intensidad es tu fuerza, pero úsala con sabiduría."
  },
  {
    signo: "Sagitario", inicio: [22, 11], fin: [21, 12], img: "/signos/sagitario.png",
    recomendacion: "Es un buen momento para aprender algo nuevo o planear un viaje."
  },
  {
    signo: "Capricornio", inicio: [22, 12], fin: [19, 1], img: "/signos/capricornio.png",
    recomendacion: "Tu disciplina dará frutos, sigue con paso firme hacia tus metas."
  }
];

function obtenerSigno(dia, mes) {
  return SIGNOS.find(({ inicio, fin }) => {
    const [di, mi] = inicio;
    const [df, mf] = fin;
    if (mi === mf) {
      return mes === mi && dia >= di && dia <= df;
    } else {
      return (mes === mi && dia >= di) || (mes === mf && dia <= df);
    }
  }) || null;
}

export default function App() {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [signo, setSigno] = useState(null);

  const calcularSigno = () => {
    if (!fecha) {
      setSigno(null);
      return;
    }
    const [yyyy, mm, dd] = fecha.split("-");
    const dia = parseInt(dd, 10);
    const mes = parseInt(mm, 10);
    const encontrado = obtenerSigno(dia, mes);
    setSigno(encontrado);
  };

  return (
    <div className="app-root">
      <h1 className="titulo">Horóscopo Místico</h1> {/* Título ajustado */}

      <div className="paneles-contenedor"> {/* Contenedor principal para centrar */}
        <div className="paneles">
          {/* Panel izquierdo */}
          <div className="panel panel-left card"> {/* Agregada clase card */}
            <label className="label">Tu Nombre</label> {/* Etiqueta ajustada */}
            <input
              className="input nombre"
              type="text"
              placeholder="Ej. Eduardo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />

            <label className="label">Tu Fecha de Nacimiento</label> {/* Etiqueta ajustada */}
            <input
              className="input fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />

            <button className="btn calcular" onClick={calcularSigno}>Ver Mi Signo</button> {/* Clase y texto ajustados */}
          </div>

          {/* Panel derecho */}
          <div className="panel panel-right card"> {/* Agregada clase card */}
            {signo ? (
              <>
                <h2 className="tu-signo">{nombre ? `${nombre}, tu signo es:` : "Tu signo es:"} <span className="signo-nombre">{signo.signo}</span></h2> {/* Ajuste de texto */}
                <div className="img-wrap">
                  <img src={signo.img} alt={signo.signo} className="signo-img" />
                </div>
                <p className="recomendacion">
                  **Recomendación de hoy:** {signo.recomendacion}
                </p>
              </>
            ) : (
              <div className="placeholder-content">
                <h2 className="tu-signo">¡Descubre tu Signo Zodiacal!</h2>
                <p className="placeholder">
                  Introduce tu fecha de nacimiento en el panel de la izquierda y haz clic en "Ver Mi Signo".
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}