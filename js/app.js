const cliente = supabase.createClient( 
  SUPABASE_URL, 
  SUPABASE_PUBLISHABLE_KEY 
); 
 
const form = document.getElementById("formActividad"); 
const lista = document.getElementById("listaActividades"); 
const mensaje = document.getElementById("mensaje"); 
const boton = document.getElementById("btnRegistrar"); 
 
function mostrarMensaje(texto, tipo = "") { 
  mensaje.textContent = texto; 
  mensaje.className = `mensaje ${tipo}`.trim(); 
} 
 
function crearElementoActividad(actividad) { 
  const articulo = document.createElement("article"); 
  articulo.className = "actividad"; 
 
  const titulo = document.createElement("h3"); 
  titulo.textContent = actividad.nombre; 
 
  const detalle = document.createElement("p"); 
  const fecha = new Date(`${actividad.fecha}T00:00:00`) 
    .toLocaleDateString("es-CR"); 
  detalle.textContent = `${actividad.categoria} - ${fecha}`; 
 
  articulo.append(titulo, detalle); 
  return articulo; 
} 
 
async function cargarActividades() { 
  mostrarMensaje("Cargando actividades..."); 
 
  const { data, error } = await cliente 
    .from("actividades") 
    .select("id, nombre, categoria, fecha") 
    .order("fecha", { ascending: true }); 
    if (error) { 
    mostrarMensaje(`No se pudieron cargar los datos: ${error.message}`, "error"); 
    return; 
  } 
 
  lista.innerHTML = ""; 
 
  if (data.length === 0) { 
    lista.textContent = "No hay actividades registradas."; 
  } else { 
    for (const actividad of data) { 
      lista.appendChild(crearElementoActividad(actividad)); 
    } 
  } 
 
  mostrarMensaje(""); 
} 
 
async function registrarActividad(event) { 
  event.preventDefault(); 
 
  const nombre = document.getElementById("nombre").value.trim(); 
  const categoria = document.getElementById("categoria").value.trim(); 
  const fecha = document.getElementById("fecha").value; 
 
  boton.disabled = true; 
  mostrarMensaje("Guardando actividad..."); 
 
  const { error } = await cliente 
    .from("actividades") 
    .insert([{ nombre, categoria, fecha }]); 
 
  if (error) { 
    mostrarMensaje(`No se pudo guardar: ${error.message}`, "error"); 
    boton.disabled = false; 
    return; 
  } 
 
  form.reset(); 
  mostrarMensaje("Actividad registrada correctamente.", "exito"); 
  boton.disabled = false; 
  await cargarActividades(); 
} 
 
form.addEventListener("submit", registrarActividad); 
cargarActividades(); 