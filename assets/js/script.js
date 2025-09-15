// =============================
// Arreglos de propiedades
// =============================
const propiedades_venta = [
  {
    nombre: "Casa familiar en Las Condes",
    src: "./assets/imgs/condes.jpeg",
    descripcion: "Hermosa casa de 2 pisos, amplia y luminosa.",
    ubicacion: "Las Condes, Santiago",
    habitaciones: 4,
    costo: 350000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Departamento moderno en Ñuñoa",
    src: "./assets/imgs/img-main.jpeg",
    descripcion: "Departamento con excelente conectividad.",
    ubicacion: "Ñuñoa, Santiago",
    habitaciones: 2,
    costo: 120000000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Parcela en Chicureo",
    src: "./assets/imgs/chicureo.webp",
    descripcion: "Gran terreno con piscina y áreas verdes.",
    ubicacion: "Chicureo, Colina",
    habitaciones: 5,
    costo: 450000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Loft en Providencia",
    src: "./assets/imgs/providencia.webp",
    descripcion: "Loft moderno ideal para jóvenes profesionales.",
    ubicacion: "Providencia, Santiago",
    habitaciones: 1,
    costo: 95000000,
    smoke: false,
    pets: false
  }
];

const propiedades_alquiler = [
  {
    nombre: "Depto amoblado en La Florida",
    src: "./assets/imgs/florida.webp",
    descripcion: "Cerca de metro, con estacionamiento incluido.",
    ubicacion: "La Florida, Santiago",
    habitaciones: 3,
    costo: 550000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa en Maipú",
    src: "./assets/imgs/maipu.webp",
    descripcion: "Casa de 2 pisos, patio grande.",
    ubicacion: "Maipú, Santiago",
    habitaciones: 4,
    costo: 680000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Depto en Recoleta",
    src: "./assets/imgs/recoleta.webp",
    descripcion: "Ideal para estudiantes.",
    ubicacion: "Recoleta, Santiago",
    habitaciones: 2,
    costo: 400000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa en Viña del Mar",
    src: "./assets/imgs/viña.webp",
    descripcion: "Vista al mar, excelente ubicación.",
    ubicacion: "Viña del Mar, Valparaíso",
    habitaciones: 3,
    costo: 800000,
    smoke: true,
    pets: true
  }
];

// =============================
// Función para renderizar propiedades
// =============================
function renderizarPropiedades(lista, contenedorId, limite = null) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return; // seguridad por si el id no existe
  contenedor.innerHTML = "";

  const propiedades = limite ? lista.slice(0, limite) : lista;

  propiedades.forEach(prop => {
    const template = `
      <div class="propiedad">
        <img src="${prop.src}" alt="${prop.nombre}">
        <h3>${prop.nombre}</h3>
        <p>${prop.descripcion}</p>
        <p><strong>Ubicación:</strong> ${prop.ubicacion}</p>
        <p><strong>Habitaciones:</strong> ${prop.habitaciones}</p>
        <p><strong>Precio:</strong> $${prop.costo.toLocaleString()}</p>
        <p>${prop.smoke ? "🚬 Se permite fumar" : "🚭 No se permite fumar"}</p>
        <p>${prop.pets ? "🐶 Se permiten mascotas" : "❌ No se permiten mascotas"}</p>
      </div>
    `;
    contenedor.innerHTML += template;
  });
}

// Ejecutar renderizado al cargar la página
renderizarPropiedades(propiedades_venta, "venta", 3);
renderizarPropiedades(propiedades_alquiler, "alquiler", 3);
