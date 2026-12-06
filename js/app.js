const form = document.getElementById("formActividad"); 
const lista = document.getElementById("listaActividades"); 
const mensaje = document.getElementById("mensaje"); 
 
const actividadesTemporales = []; 
 
function mostrarActividades() { 
  lista.innerHTML = ""; 
 
  for (const actividad of actividadesTemporales) { 
    const articulo = document.createElement("article"); 
    articulo.className = "actividad"; 
 
    const titulo = document.createElement("h3"); 
    titulo.textContent = actividad.nombre; 
 
    const detalle = document.createElement("p"); 
    detalle.textContent = `${actividad.categoria} - ${actividad.fecha}`; 
 
    articulo.append(titulo, detalle); 
    lista.appendChild(articulo); 
  } 
} 
form.addEventListener("submit", function (event) { 
  event.preventDefault(); 
 
  const actividad = { 
    nombre: document.getElementById("nombre").value.trim(), 
    categoria: document.getElementById("categoria").value.trim(), 
    fecha: document.getElementById("fecha").value 
  }; 
 
  actividadesTemporales.push(actividad); 
  form.reset(); 
  mensaje.textContent = "Actividad registrada temporalmente."; 
  mensaje.className = "mensaje exito"; 
  mostrarActividades(); 
});