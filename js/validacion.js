/* validacion.js: validación del formulario de cotización con expresiones regulares. */
"use strict";

const REGLAS = Object.freeze( {
  dni: /^\d{8}$/,
  ruc: /^\d{11}$/,
  celular: /^9\d{8}$/,
  nombre: /^(?=.*\p{L})[\p{L}\p{N} .,'&-]{3,80}$/u
} );

function tipoDocumento ( valor )
{
  if ( REGLAS.dni.test( valor ) ) return "DNI";
  if ( REGLAS.ruc.test( valor ) ) return "RUC";
  return null;
}

/* Fecha local en formato AAAA-MM-DD (toISOString usaría la hora UTC) */
function fechaLocal ( fecha = new Date() )
{
  const mes = String( fecha.getMonth() + 1 ).padStart( 2, "0" );
  const dia = String( fecha.getDate() ).padStart( 2, "0" );
  return `${ fecha.getFullYear() }-${ mes }-${ dia }`;
}

/* Devuelve el mensaje de error de un campo, o "" si es válido */
function validarCampo ( nombre, valor, hoy = fechaLocal() )
{
  const v = String( valor ).trim();
  switch ( nombre )
  {
    case "nombre":
      return REGLAS.nombre.test( v ) ? "" : "Escribe tu nombre o razón social (mínimo 3 caracteres).";
    case "documento":
      return tipoDocumento( v ) ? "" : "Ingresa un DNI de 8 dígitos o un RUC de 11 dígitos.";
    case "celular":
      return REGLAS.celular.test( v ) ? "" : "El celular debe tener 9 dígitos y empezar con 9.";
    case "distrito":
      return v ? "" : "Selecciona el distrito de la obra.";
    case "fecha":
      if ( !/^\d{4}-\d{2}-\d{2}$/.test( v ) ) return "Elige la fecha de entrega.";
      return v >= hoy ? "" : "La fecha de entrega no puede ser anterior a hoy.";
    case "materiales":
      return v.length >= 5 ? "" : "Indica los materiales que necesitas (mínimo 5 caracteres).";
    case "mensaje":
      return v.length >= 10 ? "" : "Escribe un mensaje de al menos 10 caracteres.";
    default:
      return "";
  }
}

if ( typeof document !== "undefined" )
{
  const formulario = document.getElementById( "form-cotizacion" );
  const resumen = document.getElementById( "resumen-errores" );
  const confirmacion = document.getElementById( "confirmacion" );
  const campos = [ "nombre", "documento", "celular", "distrito", "fecha", "materiales", "mensaje" ]
    .map( ( nombre ) => formulario.elements[ nombre ] );

  formulario.noValidate = true; // con JavaScript mostramos mensajes propios
  formulario.elements.fecha.min = fechaLocal();

  const consulta = new URLSearchParams( location.search );
  const lista = consulta.get( "materiales" );
  if ( lista ) formulario.elements.materiales.value = lista.slice( 0, 600 );
  if ( consulta.get( "cotizacion" ) === "1" && typeof leerCotizacion === "function" )
  {
    const guardada = leerCotizacion();
    if ( guardada.length > 0 ) formulario.elements.materiales.value = textoCotizacion( guardada ).slice( 0, 600 );
  }

  const revisar = ( campo ) =>
  {
    const mensaje = validarCampo( campo.name, campo.value );
    campo.setAttribute( "aria-invalid", String( Boolean( mensaje ) ) );
    document.getElementById( `${ campo.name }-error` ).textContent = mensaje;
    return !mensaje;
  };

  campos.forEach( ( campo ) =>
  {
    campo.addEventListener( "blur", () => { if ( campo.value ) revisar( campo ); } );
    campo.addEventListener( "input", () =>
    {
      if ( campo.getAttribute( "aria-invalid" ) === "true" ) revisar( campo );
    } );
  } );

  formulario.addEventListener( "submit", ( evento ) =>
  {
    evento.preventDefault(); // envío simulado: no se transmite nada
    const invalidos = campos.filter( ( campo ) => !revisar( campo ) );
    resumen.hidden = invalidos.length === 0;
    if ( invalidos.length > 0 )
    {
      resumen.textContent = invalidos.length === 1
        ? "Hay 1 campo por corregir."
        : `Hay ${ invalidos.length } campos por corregir.`;
      invalidos[ 0 ].focus();
      return;
    }
    const documento = tipoDocumento( formulario.elements.documento.value.trim() );
    confirmacion.textContent = `Cotización registrada (envío simulado). Documento: ${ documento }. ` +
      `Distrito: ${ formulario.elements.distrito.value }. No se guardó ningún dato.`;
    confirmacion.hidden = false;
    formulario.reset();
    campos.forEach( ( campo ) => campo.removeAttribute( "aria-invalid" ) );
    confirmacion.focus();
  } );

  formulario.addEventListener( "input", () => { confirmacion.hidden = true; } );
}

if ( typeof module !== "undefined" ) module.exports = { REGLAS, tipoDocumento, fechaLocal, validarCampo };
