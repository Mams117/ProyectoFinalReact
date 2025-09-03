export const validationsForm = (form) => {
  let errores = {};
  let regexName = /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/;
  let regexComments = /^.{1,255}$/;
  let regexText40 = /^.{1,40}$/;
  let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Nombre
  if (!form.nombre) {
    errores.nombre = "El campo es obligatorio.";
  } else if (!regexText40.test(form.nombre.trim())) {
    errores.nombre = "El campo admite hasta 40 caracteres.";
  } else {
    errores.nombre = "";
  }

  // Dirección
  if (!form.direccion) {
    errores.direccion = "El campo es obligatorio.";
  } else if (!regexText40.test(form.direccion.trim())) {
    errores.direccion = "El campo admite hasta 40 caracteres.";
  } else {
    errores.direccion = "";
  }

  // Teléfono
  if (!form.telefono) {
    errores.telefono = "El campo es obligatorio.";
  } else if (!regexText40.test(form.telefono.trim())) {
    errores.telefono = "El campo admite hasta 40 caracteres.";
  } else {
    errores.telefono = "";
  }

  // Correo
  if (!form.correo) {
    errores.correo = "El campo es obligatorio.";
  } else if (!regexCorreo.test(form.correo.trim())) {
    errores.correo = "Correo electrónico inválido.";
  } else {
    errores.correo = "";
  }

  return errores;
};

const ClienteForm = {
  validationsForm,
};

export default ClienteForm;
