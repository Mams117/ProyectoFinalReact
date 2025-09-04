export const validationsForm = (form) => {
  let errores = {};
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

  return errores;
};

const CategoriaForm = {
  validationsForm,
};

export default CategoriaForm;
