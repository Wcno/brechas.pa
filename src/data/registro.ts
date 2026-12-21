export const revision = '2026-12-20'

export interface Caso {
  id: string
  pais: 'PA'
  estado: 'verificado'
  nombre: string
  siglas?: string
  sector: 'Público' | 'Privado'
  fecha: string
  resumen: string
  hechos: string
  datos: string
  alcance: string
  fuentes: { titulo: string; url: string }[]
}

const registro: Caso[] = [
  {
    id: 'minsa-2026-12-09',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Ministerio de Salud',
    siglas: 'MINSA',
    sector: 'Público',
    fecha: '2026-12-09',
    resumen: 'Acceso a datos personales y registros de vacunación.',
    hechos: 'El 9 de diciembre, el MINSA confirmó que terceros accedieron sin autorización a servidores de vigilancia epidemiológica y del Registro de Vacunación. La Autoridad Nacional para la Innovación Gubernamental (AIG) dio la alerta.',
    datos: 'El aviso menciona nombres, cédulas, fechas de nacimiento, direcciones, teléfonos, correos electrónicos e historiales de vacunación. También identifica información de usuarios internos del MINSA.',
    alcance: 'El MINSA también informó que se enviaron correos sin autorización desde una dirección institucional. El comunicado no precisó cuándo comenzó el acceso ni confirmó las cifras de personas afectadas que circulaban en redes.',
    fuentes: [
      { titulo: 'Telemetro · Datos que el MINSA identificó en su comunicado', url: 'https://www.telemetro.com/nacionales/cedulas-telefonos-y-registros-vacunacion-estos-son-los-datos-comprometidos-los-sistemas-del-minsa-n6100971/amp' },
      { titulo: 'TVN Noticias · Investigación del Ministerio Público', url: 'https://www.tvn-2.com/nacionales/ministerio-publico-investiga-vulneracion-datos-minsa-fernandoboydgalindo_1_2274856.html' },
      { titulo: 'La Estrella de Panamá · Aviso sobre correos enviados sin autorización', url: 'https://www.laestrella.com.pa/panama/nacional/minsa-confirma-acceso-no-autorizado-a-datos-de-vigilancia-epidemiologica-y-vacunacion-PP27934847' },
    ],
  },
  {
    id: 'do-it-center-2026-11-13',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Do it Center',
    sector: 'Privado',
    fecha: '2026-11-13',
    resumen: 'Exposición de información de clientes en una base de datos.',
    hechos: 'El 6 de noviembre, Do it Center detectó indicios de acceso sin autorización a una base de datos. El 13 de noviembre comunicó por correo a parte de sus clientes que el incidente comprometió la confidencialidad de su información.',
    datos: 'El aviso citado por Nexo confirma la pérdida de confidencialidad de información de clientes. La mención de nombres y datos de tarjetas de crédito procede del resumen del correo que un ingeniero publicó en Instagram y que Nexo recogió en su artículo.',
    alcance: 'Según Nexo, cada destinatario recibió cuatro dígitos para identificar la tarjeta posiblemente afectada. Se desconoce qué parte del número pudo quedar expuesta y cuántos clientes resultaron afectados.',
    fuentes: [
      { titulo: 'Nexo · Correo de Do it Center a sus clientes', url: 'https://nexo.la/do-it-center-filtracion-datos-tarjetas/' },
      { titulo: 'Devel Group · Cronología del aviso del 13 de noviembre, sin identificar al comercio', url: 'https://devel.group/blog/brecha-de-datos-confirmada-en-empresa-del-sector-retail-panama/' },
    ],
  },
  {
    id: 'uaf-2026-07-03',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Unidad de Análisis Financiero',
    siglas: 'UAF',
    sector: 'Público',
    fecha: '2026-07-03',
    resumen: 'Extracción de datos de usuarios de una plataforma de la UAF.',
    hechos: 'La UAF informó de un incidente el 30 de junio y suspendió temporalmente sus plataformas. El 3 de julio, La Estrella de Panamá publicó la confirmación del administrador de la Autoridad Nacional para la Innovación Gubernamental (AIG).',
    datos: 'La AIG confirmó que terceros extrajeron información de usuarios. En declaraciones recogidas por ECO TV, su administrador precisó que se comprometieron credenciales de usuarios externos que envían reportes a través de la plataforma.',
    alcance: 'La UAF indicó que sus verificaciones iniciales no mostraban daños a la información que administra. Según la AIG, la separación entre sistemas impidió el acceso a los datos financieros.',
    fuentes: [
      { titulo: 'La Estrella de Panamá · Declaraciones del administrador de la AIG', url: 'https://www.laestrella.com.pa/amp/economia/golpe-cibernetico-en-el-registro-de-beneficiarios-finales-y-la-uaf-aig-aclara-impacto-BI23812993' },
      { titulo: 'ECO TV · Aclaración de la AIG sobre las credenciales afectadas', url: 'https://www.ecotvpanama.com/aig-advierte-aumento-300-ciberataques-y-refuerza-la-seguridad-del-estado-n6084558' },
      { titulo: 'Nexo · Cronología de incidentes en Panamá', url: 'https://nexo.la/hackeos-2026-panama-mundo/' },
    ],
  },
  {
    id: 'titan-2026-04-15',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Almacenes Titán',
    sector: 'Privado',
    fecha: '2026-04-15',
    resumen: 'Acceso a nombres, cédulas y datos de contacto de clientes.',
    hechos: 'Almacenes Titán detectó el acceso a su base de datos el 11 de abril. La Prensa publicó el 15 de abril los detalles del comunicado en el que la empresa confirmó la brecha.',
    datos: 'Quedaron comprometidos nombres, números de cédula, direcciones de correo electrónico y números de celular de clientes.',
    alcance: 'La empresa informó que contrató especialistas para investigar el incidente y reforzar sus sistemas. Las fuentes citadas no precisan el número de clientes afectados.',
    fuentes: [
      { titulo: 'La Prensa · Comunicado de Almacenes Titán', url: 'https://www.prensa.com/economia/se-registra-un-nuevo-ataque-cibernetico-ahora-fue-un-almacen/' },
      { titulo: 'Nexo · Cronología de incidentes en Panamá', url: 'https://nexo.la/hackeos-2026-panama-mundo/' },
    ],
  },
]

export const casos = registro.sort((a, b) => b.fecha.localeCompare(a.fecha))

const corta = new Intl.DateTimeFormat('es-PA', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
const larga = new Intl.DateTimeFormat('es-PA', { dateStyle: 'long', timeZone: 'UTC' })
export const fechaCorta = (fecha: string) => corta.format(new Date(fecha))
export const fechaLarga = (fecha: string) => larga.format(new Date(fecha))
