export const validationsForm = (form) => {
  let errores = {};
  let regexText40 = /^.{1,40}$/;
  let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Nombre
  if (!form.nombre) {
    errores.nombre = "El campo es obligatorio.";
  } else {
    errores.nombre = "";
  }

  // Dirección
  if (!form.descripcion) {
    errores.descripcion = "El campo es obligatorio.";
  } else {
    errores.descripcion = "";
  }

  // Teléfono
  if (!form.cantidad) {
    errores.cantidad = "El campo es obligatorio.";
  } else {
    errores.cantidad = "";
  }

  // Correo
  if (!form.estado) {
    errores.estado = "El campo es obligatorio.";
  } else {
    errores.estado = "";
  }

  if (!form.categoria) {
    errores.categoria = "El campo es obligatorio.";
  } else {
    errores.categoria = "";
  }

  return errores;
};

const ArticuloForm = {
  validationsForm,
};

export default ArticuloForm;
