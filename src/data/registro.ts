export const revision = '2026-12-21'

export interface Caso {
  id: string
  pais: 'PA'
  estado: 'verificado'
  nombre: string
  siglas?: string
  sector: 'Público' | 'Privado'
  fecha: string
  etiquetas: string[]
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
    etiquetas: ['Identidad', 'Contacto', 'Dirección', 'Vacunación'],
    resumen: 'Acceso a datos personales y registros de vacunación.',
    hechos: 'El 9 de diciembre, el MINSA confirmó que terceros accedieron sin autorización a servidores de vigilancia epidemiológica y del Registro de Vacunación. La Autoridad Nacional para la Innovación Gubernamental (AIG) dio la alerta.',
    datos: 'El aviso menciona nombres, cédulas, fechas de nacimiento, direcciones, teléfonos, correos electrónicos e historiales de vacunación. También identifica información de usuarios internos del MINSA.',
    alcance: 'El MINSA también informó que se enviaron correos sin autorización desde una dirección institucional. El comunicado no precisó cuándo comenzó el acceso ni confirmó las cifras de personas afectadas que circulaban en redes.',
    fuentes: [
      { titulo: 'Telemetro · Datos que el MINSA identificó en su comunicado', url: 'https://www.telemetro.com/nacionales/cedulas-telefonos-y-registros-vacunacion-estos-son-los-datos-comprometidos-los-sistemas-del-minsa-n6100971/amp' },
      { titulo: 'TVN Noticias · Investigación del Ministerio Público', url: 'https://www.tvn-2.com/nacionales/ministerio-publico-investiga-vulneracion-datos-minsa-fernandoboydgalindo_1_2274856.html' },
      { titulo: 'La Estrella de Panamá · Aviso sobre correos enviados sin autorización', url: 'https://www.laestrella.com.pa/panama/nacional/minsa-confirma-acceso-no-autorizado-a-datos-de-vigilancia-epidemiologica-y-vacunacion-PP27934847' },
      { titulo: 'TVN Noticias en Instagram · Investigación de los sistemas del MINSA', url: 'https://www.instagram.com/reel/DgxtJd4hp8Z/' },
      { titulo: 'La Prensa en X · Advertencia del ministro de Salud', url: 'https://x.com/prensacom/status/2131060576600158677' },
    ],
  },
  {
    id: 'do-it-center-2026-11-13',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Do it Center',
    sector: 'Privado',
    fecha: '2026-11-13',
    etiquetas: ['Nombres', 'Datos de tarjetas de crédito'],
    resumen: 'Exposición de información de clientes en una base de datos.',
    hechos: 'El 6 de noviembre, Do it Center detectó indicios de acceso sin autorización a una base de datos. El 13 de noviembre comunicó por correo a parte de sus clientes que el incidente comprometió la confidencialidad de su información.',
    datos: 'El aviso citado por Nexo confirma la pérdida de confidencialidad de información de clientes. Demóstenes García indicó en Instagram que el aviso mencionaba nombres, apellidos y datos de tarjetas de crédito. En una segunda publicación, explicó que la empresa vinculó el incidente con compras en su tienda en línea.',
    alcance: 'Según Nexo, cada destinatario recibió cuatro dígitos para identificar la tarjeta posiblemente afectada. Se desconoce qué parte del número pudo quedar expuesta y cuántos clientes resultaron afectados.',
    fuentes: [
      { titulo: 'Nexo · Correo de Do it Center a sus clientes', url: 'https://nexo.la/do-it-center-filtracion-datos-tarjetas/' },
      { titulo: 'Demóstenes García en Instagram · Resumen del aviso a clientes', url: 'https://www.instagram.com/reel/DfsZQHPnMXa/' },
      { titulo: 'Demóstenes García en Instagram · Respuesta de la empresa sobre compras en línea', url: 'https://www.instagram.com/reel/Df0YVvKks4g/' },
      { titulo: 'Devel Group · Cronología del aviso del 13 de noviembre, sin identificar al comercio', url: 'https://devel.group/blog/brecha-de-datos-confirmada-en-empresa-del-sector-retail-panama/' },
    ],
  },
  {
    id: 'laboratorio-clinico-fernandez-2026-09-29',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Laboratorio Clínico Fernández',
    sector: 'Privado',
    fecha: '2026-09-29',
    etiquetas: ['Nombres', 'Cédulas'],
    resumen: 'Acceso a nombres y números de cédula de pacientes.',
    hechos: 'El laboratorio suspendió temporalmente sus sistemas y la atención presencial mientras investigaba un incidente informático. El 29 de septiembre, Devel Group publicó detalles del comunicado en el que el laboratorio confirmó que terceros accedieron sin autorización a información de un grupo de pacientes.',
    datos: 'El laboratorio identificó nombres y números de cédula como los datos que pudieron quedar expuestos. El comunicado citado no especifica cuántas personas se vieron afectadas.',
    alcance: 'La investigación del laboratorio no encontró indicios de acceso a resultados de pruebas, historiales clínicos, otra información médica o datos financieros. El 30 de septiembre, el laboratorio anunció en Instagram que todas sus sucursales atendían en horario regular.',
    fuentes: [
      { titulo: 'Devel Group · Confirmación del laboratorio y alcance del acceso a datos', url: 'https://devel.group/blog/laboratorio-clinico-fernandez-confirma-incidente-informatico-que-afecto-temporalmente-sus-operaciones-en-panama/' },
      { titulo: 'Laboratorio Clínico Fernández en Instagram · Atención en las sucursales el 30 de septiembre', url: 'https://www.instagram.com/p/Dd6tICfx0ae/' },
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
    etiquetas: ['Credenciales de usuarios externos'],
    resumen: 'Extracción de datos de usuarios de una plataforma de la UAF.',
    hechos: 'La UAF informó de un incidente el 30 de junio y suspendió temporalmente sus plataformas. El 3 de julio, La Estrella de Panamá publicó la confirmación del administrador de la Autoridad Nacional para la Innovación Gubernamental (AIG).',
    datos: 'La AIG confirmó que terceros extrajeron información de usuarios. En declaraciones recogidas por ECO TV, su administrador precisó que se comprometieron credenciales de usuarios externos que envían reportes a través de la plataforma.',
    alcance: 'La UAF indicó que sus verificaciones iniciales no mostraban daños a la información que administra. Según la AIG, la separación entre sistemas impidió el acceso a los datos financieros.',
    fuentes: [
      { titulo: 'Unidad de Análisis Financiero · Comunicado inicial sobre el incidente', url: 'https://www.uaf.gob.pa/comunicado-2/' },
      { titulo: 'La Estrella de Panamá · Declaraciones del administrador de la AIG', url: 'https://www.laestrella.com.pa/amp/economia/golpe-cibernetico-en-el-registro-de-beneficiarios-finales-y-la-uaf-aig-aclara-impacto-BI23812993' },
      { titulo: 'ECO TV · Aclaración de la AIG sobre las credenciales afectadas', url: 'https://www.ecotvpanama.com/aig-advierte-aumento-300-ciberataques-y-refuerza-la-seguridad-del-estado-n6084558' },
      { titulo: 'Dumas Informa en Instagram · Primer aviso de la UAF', url: 'https://www.instagram.com/reel/DaOvE1oReMq/' },
    ],
  },
  {
    id: 'titan-2026-04-15',
    pais: 'PA',
    estado: 'verificado',
    nombre: 'Almacenes Titán',
    sector: 'Privado',
    fecha: '2026-04-15',
    etiquetas: ['Nombres', 'Cédulas', 'Correo electrónico', 'Celular'],
    resumen: 'Acceso a nombres, cédulas y datos de contacto de clientes.',
    hechos: 'Almacenes Titán detectó el acceso a su base de datos el 11 de abril. La Prensa publicó el 15 de abril los detalles del comunicado en el que la empresa confirmó la brecha.',
    datos: 'Quedaron comprometidos nombres, números de cédula, direcciones de correo electrónico y números de celular de clientes.',
    alcance: 'La empresa informó que contrató especialistas para investigar el incidente y reforzar sus sistemas. Las fuentes citadas no precisan el número de clientes afectados.',
    fuentes: [
      { titulo: 'La Prensa · Comunicado de Almacenes Titán', url: 'https://www.prensa.com/economia/se-registra-un-nuevo-ataque-cibernetico-ahora-fue-un-almacen/' },
      { titulo: 'PNN Panamá en Instagram · Datos señalados en el aviso a clientes', url: 'https://www.instagram.com/reel/DXJ18LCEq6Y/' },
      { titulo: 'Nexo · Cronología de incidentes en Panamá', url: 'https://nexo.la/hackeos-2026-panama-mundo/' },
    ],
  },
]

export const estados = {
  verificado: 'Brecha verificada',
  incidente: 'Incidente confirmado',
  investigacion: 'En investigación',
  'sin-confirmar': 'Sin confirmar',
  descartado: 'Ataque descartado',
  intento: 'Intento de ataque',
} as const

export type Aviso = Omit<Caso, 'estado' | 'etiquetas' | 'datos' | 'alcance'> & {
  estado: Exclude<keyof typeof estados, 'verificado'>
}

export const avisos: Aviso[] = [
  {
    "id": "metro-2026-08-01",
    "pais": "PA",
    "estado": "incidente",
    "nombre": "Metro de Panamá",
    "sector": "Público",
    "fecha": "2026-08-01",
    "resumen": "Incidente en la infraestructura tecnológica.",
    "hechos": "El Metro informó en X de un incidente en parte de su infraestructura tecnológica. No precisó qué información pudo verse afectada.",
    "fuentes": [
      {
        "titulo": "Metro de Panamá en X",
        "url": "https://x.com/elmetrodepanama/status/2083669317007126677"
      }
    ]
  },
  {
    "id": "proveedor-estatal-2026-07-05",
    "pais": "PA",
    "estado": "sin-confirmar",
    "nombre": "Tocumen, UMIP, Pasaportes y ARAP",
    "sector": "Público",
    "fecha": "2026-07-05",
    "resumen": "Documentos vinculados a un posible incidente de 2024.",
    "hechos": "El análisis preliminar de la AIG relacionó la alerta sobre documentos de las cuatro entidades con un incidente de un proveedor en 2024. Tocumen y la UMIP descartaron una vulneración de sus sistemas.",
    "fuentes": [
      {
        "titulo": "La Prensa · Análisis de la AIG",
        "url": "https://www.prensa.com/economia/alertan-sobre-presunta-filtracion-de-documentos-de-entidades-publicas-debido-a-ciberataque/"
      },
      {
        "titulo": "La Estrella · Aclaraciones de Tocumen y la UMIP",
        "url": "https://www.laestrella.com.pa/panama/nacional/tocumen-y-la-umip-desmienten-rumores-sobre-presunta-filtracion-de-datos-GM23851070"
      }
    ]
  },
  {
    "id": "beneficiarios-finales-2026-07-02",
    "pais": "PA",
    "estado": "descartado",
    "nombre": "Registro de Beneficiarios Finales",
    "sector": "Público",
    "fecha": "2026-07-02",
    "resumen": "Suspensión preventiva del acceso al registro.",
    "hechos": "La Superintendencia de Sujetos no Financieros suspendió el acceso de forma preventiva. La AIG descartó un ciberataque tras revisar la alerta.",
    "fuentes": [
      {
        "titulo": "La Estrella · Resultado de la revisión técnica",
        "url": "https://www.laestrella.com.pa/amp/economia/golpe-cibernetico-en-el-registro-de-beneficiarios-finales-y-la-uaf-aig-aclara-impacto-BI23812993"
      }
    ]
  },
  {
    "id": "radimagen-2026-05-03",
    "pais": "PA",
    "estado": "sin-confirmar",
    "nombre": "Radimagen",
    "sector": "Privado",
    "fecha": "2026-05-03",
    "resumen": "Presunta filtración de datos de pacientes.",
    "hechos": "Un informe de la firma Vecert, recogido por La Estrella de Panamá, vinculó a la red de Radimagen con registros ofrecidos en el mercado negro y situó el caso a comienzos de mayo. No encontramos un comunicado de la empresa ni una confirmación de las autoridades.",
    "fuentes": [
      {
        "titulo": "La Estrella de Panamá · Informe de Vecert sobre los registros en venta",
        "url": "https://www.laestrella.com.pa/economia/panama-figura-entre-los-paises-con-mas-datos-filtrados-en-la-dark-web-LK22829244"
      },
      {
        "titulo": "Demóstenes García · Análisis de los reportes y de lo que falta por confirmar",
        "url": "https://www.demogar.com/2026/05/04/medico-medico/"
      }
    ]
  },
  {
    "id": "contraloria-2026-05-03",
    "pais": "PA",
    "estado": "incidente",
    "nombre": "Contraloría General",
    "sector": "Público",
    "fecha": "2026-05-03",
    "resumen": "Eliminación de publicaciones en Instagram.",
    "hechos": "La Contraloría comunicó un segundo incidente en Instagram. Terceros eliminaron las publicaciones de la cuenta, según el comunicado recogido por TVN.",
    "fuentes": [
      {
        "titulo": "Contraloría en X",
        "url": "https://x.com/ContraloriaPma/status/2051012191894024507"
      },
      {
        "titulo": "TVN Noticias · Eliminación de publicaciones",
        "url": "https://www.tvn-2.com/nacionales/hackean-cuenta-instagram-contraloria-eliminan-publicaciones_1_2239240.html"
      }
    ]
  },
  {
    "id": "minimed-2026-05-02",
    "pais": "PA",
    "estado": "sin-confirmar",
    "nombre": "MiniMed",
    "sector": "Privado",
    "fecha": "2026-05-02",
    "resumen": "Presunta filtración de datos de pacientes.",
    "hechos": "En febrero, un vendedor ofreció en un foro una supuesta base de datos de MiniMed con unos 400,000 registros. Un informe de la firma Vecert volvió a señalar a la empresa a comienzos de mayo. Según Destino Panamá, MiniMed reconoció una incidencia técnica asociada a servicios externos y activó sus protocolos internos. No encontramos el texto de su comunicado ni una confirmación oficial de que se expusieran datos. La cifra procede del vendedor y no se ha verificado.",
    "fuentes": [
      {
        "titulo": "Destino Panamá · Respuesta de MiniMed",
        "url": "https://destinopanama.com.pa/2026/05/la-historia-clinica-en-la-mira/"
      },
      {
        "titulo": "La Estrella de Panamá · Informe de Vecert sobre los registros en venta",
        "url": "https://www.laestrella.com.pa/economia/panama-figura-entre-los-paises-con-mas-datos-filtrados-en-la-dark-web-LK22829244"
      },
      {
        "titulo": "Demóstenes García · Análisis de los reportes y de lo que falta por confirmar",
        "url": "https://www.demogar.com/2026/05/04/medico-medico/"
      },
      {
        "titulo": "Brinztech · Alerta de febrero sobre la oferta en un foro (en inglés)",
        "url": "https://www.brinztech.com/breach-alerts/brinztech-alert-400000-records-of-minimed-panama-on-sale/"
      }
    ]
  },
  {
    "id": "panama-emprende-2026-04-25",
    "pais": "PA",
    "estado": "incidente",
    "nombre": "Panamá Emprende",
    "sector": "Público",
    "fecha": "2026-04-25",
    "resumen": "Posible exposición de información comercial pública.",
    "hechos": "La AIG confirmó el incidente a La Prensa. Describió como pública y desactualizada la información que pudo quedar expuesta, entre ella nombres de empresas y avisos de operación.",
    "fuentes": [
      {
        "titulo": "La Prensa · Declaraciones de la AIG",
        "url": "https://www.prensa.com/economia/panama-emprende-sufre-ataque-cibernetico-mici-y-la-aig-investigan/"
      }
    ]
  },
  {
    "id": "bladex-2026-04-22",
    "pais": "PA",
    "estado": "sin-confirmar",
    "nombre": "Bladex",
    "sector": "Privado",
    "fecha": "2026-04-22",
    "resumen": "Presunto ataque de ransomware atribuido a LockBit 5.0.",
    "hechos": "El 22 de abril, FalconFeeds alertó de que el grupo LockBit 5.0 se atribuía un ataque contra el banco y amenazaba con publicar información. Devel Group señaló que no había evidencia pública que confirmara la autenticidad de los datos ni el alcance del incidente. No encontramos un comunicado de Bladex sobre el caso.",
    "fuentes": [
      {
        "titulo": "Devel Group · Análisis de la publicación atribuida a LockBit 5.0",
        "url": "https://devel.group/blog/bladex-aparece-en-portal-de-filtracion-atribuido-a-lockbit-5-0"
      },
      {
        "titulo": "FalconFeeds en X · Alerta sobre Bladex (en inglés)",
        "url": "https://x.com/FalconFeedsio/status/2047037796838494293"
      }
    ]
  },
  {
    "id": "css-2026-04-18",
    "pais": "PA",
    "estado": "investigacion",
    "nombre": "Caja de Seguro Social",
    "siglas": "CSS",
    "sector": "Público",
    "fecha": "2026-04-18",
    "resumen": "Ataque a correos institucionales tras la alerta del 27 de marzo.",
    "hechos": "Tras la alerta de la CSS, la Procuraduría confirmó dos investigaciones por un ataque a correos institucionales. La Estrella de Panamá también informó de denuncias sobre una posible filtración. La Procuraduría no confirmó en ese aviso que se hubieran extraído expedientes de asegurados.",
    "fuentes": [
      {
        "titulo": "CSS en X · Alerta del 27 de marzo",
        "url": "https://x.com/CSSPanama/status/2037718044982600055"
      },
      {
        "titulo": "Procuraduría en X · Investigaciones del 18 de abril",
        "url": "https://x.com/PGN_PANAMA/status/2045610616178553261"
      },
      {
        "titulo": "La Estrella en Instagram",
        "url": "https://www.instagram.com/p/DXSdsr_Dt0p/"
      }
    ]
  },
  {
    "id": "contraloria-2026-04-12",
    "pais": "PA",
    "estado": "incidente",
    "nombre": "Contraloría General",
    "sector": "Público",
    "fecha": "2026-04-12",
    "resumen": "Toma de control de la cuenta oficial de Instagram.",
    "hechos": "La entidad confirmó en X que terceros tomaron el control de su cuenta de Instagram. Panorama Económico informó sobre la aparición de imágenes ajenas a la institución.",
    "fuentes": [
      {
        "titulo": "Contraloría en X",
        "url": "https://x.com/ContraloriaPma/status/2043511008107376753"
      },
      {
        "titulo": "Panorama Económico en Instagram",
        "url": "https://www.instagram.com/reel/DXDfrY0jaLo/"
      }
    ]
  },
  {
    "id": "toabre-2026-03-31",
    "pais": "PA",
    "estado": "sin-confirmar",
    "nombre": "Parque Eólico Toabré",
    "sector": "Privado",
    "fecha": "2026-03-31",
    "resumen": "Presunto ataque de ransomware atribuido a Everest.",
    "hechos": "El 31 de marzo, Ransomware.live registró que el grupo Everest se atribuía un ataque contra el parque. Un informe de la firma Vecert, recogido por La Estrella de Panamá, volvió a mencionarlo y fechó un incidente el 9 de mayo. No encontramos un comunicado de la empresa ni una confirmación de las autoridades.",
    "fuentes": [
      {
        "titulo": "La Estrella de Panamá · Informe de Vecert sobre incidentes en Panamá",
        "url": "https://www.laestrella.com.pa/economia/panama-figura-entre-los-paises-con-mas-datos-filtrados-en-la-dark-web-LK22829244"
      },
      {
        "titulo": "Ransomware.live · Registro de la atribución, sin verificar (en inglés)",
        "url": "https://www.ransomware.live/id/UGFycXVlIEXDs2xpY28gVG9hYnLDqUBldmVyZXN0"
      }
    ]
  },
  {
    "id": "empleos-panama-2026-03-25",
    "pais": "PA",
    "estado": "intento",
    "nombre": "Empleos Panamá",
    "sector": "Público",
    "fecha": "2026-03-25",
    "resumen": "Intento de ciberataque y mantenimiento preventivo.",
    "hechos": "El Ministerio de Trabajo y Desarrollo Laboral informó de un intento de ataque y del mantenimiento preventivo de la plataforma.",
    "fuentes": [
      {
        "titulo": "Ministerio de Trabajo en X",
        "url": "https://x.com/MitradelPma/status/2036977502569025554"
      }
    ]
  }
]

export const entradas = [...registro, ...avisos].sort((a,b) => b.fecha.localeCompare(a.fecha))
export const casos = registro.sort((a, b) => b.fecha.localeCompare(a.fecha))

const corta = new Intl.DateTimeFormat('es-PA', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
const larga = new Intl.DateTimeFormat('es-PA', { dateStyle: 'long', timeZone: 'UTC' })
export const fechaCorta = (fecha: string) => corta.format(new Date(fecha))
export const fechaLarga = (fecha: string) => larga.format(new Date(fecha))
