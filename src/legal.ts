export type LegalDoc = {
  id: string
  label: string
  title: string
  sections: { heading: string; text: string }[]
}

export const legalUpdated = '26 de diciembre de 2026'

export const legalDocs: LegalDoc[] = [
  {
    id: 'terminos',
    label: 'Términos y condiciones',
    title: 'Términos y condiciones de uso',
    sections: [
      {
        heading: '1. Aceptación',
        text: 'Estos términos regulan el uso del sitio web de DICOPE (dicope.com.pe). Al navegar por él, usted declara haberlos leído y aceptado. Si no está de acuerdo, le pedimos no utilizar el sitio.',
      },
      {
        heading: '2. Finalidad del sitio',
        text: 'El sitio tiene carácter informativo: presenta a DICOPE, sus servicios de distribución de publicaciones y colecciones, sus marcas aliadas y sus canales de contacto. La información no constituye una oferta comercial vinculante. Las condiciones de cada servicio se acuerdan directamente con el cliente.',
      },
      {
        heading: '3. Uso permitido',
        text: 'El usuario se compromete a usar el sitio de forma lícita y a no realizar acciones que dañen, sobrecarguen o impidan su funcionamiento, ni intentar acceder sin autorización a sus sistemas.',
      },
      {
        heading: '4. Propiedad intelectual',
        text: 'Los textos, el diseño, los logotipos y demás contenidos pertenecen a DICOPE o a sus respectivos titulares, y están protegidos por las normas de propiedad intelectual, entre ellas el Decreto Legislativo 822. No pueden reproducirse ni distribuirse sin autorización. Las marcas de terceros pertenecen a sus propietarios.',
      },
      {
        heading: '5. Enlaces a terceros',
        text: 'El sitio contiene enlaces a páginas de terceros, como las de nuestras marcas aliadas. DICOPE no controla su contenido ni sus políticas, que se rigen por sus propios términos.',
      },
      {
        heading: '6. Responsabilidad',
        text: 'DICOPE procura que la información esté actualizada y que el sitio funcione correctamente, pero no garantiza que esté libre de errores o interrupciones. Nada de lo indicado aquí limita los derechos que la ley reconoce a los consumidores.',
      },
      {
        heading: '7. Cambios y ley aplicable',
        text: 'DICOPE puede actualizar estos términos; rige la versión publicada en el sitio. Se aplican las leyes de la República del Perú y cualquier controversia se somete a las autoridades competentes de Lima.',
      },
    ],
  },
  {
    id: 'privacidad',
    label: 'Política de privacidad',
    title: 'Política de privacidad',
    sections: [
      {
        heading: '1. Responsable',
        text: 'DICOPE es responsable del tratamiento de los datos personales que usted nos proporcione. Puede escribirnos a contacto@dicope.com.pe.',
      },
      {
        heading: '2. Datos que tratamos',
        text: 'Este sitio no tiene formularios ni registro de usuarios. Solo recibimos los datos que usted decida enviarnos al escribirnos o llamarnos, como su nombre, correo, teléfono y el contenido de su consulta. El servidor que aloja el sitio puede registrar datos técnicos, como la dirección IP, por seguridad y funcionamiento.',
      },
      {
        heading: '3. Finalidad',
        text: 'Usamos esos datos para atender su consulta, preparar propuestas y gestionar la relación comercial. No los vendemos ni los usamos para fines distintos sin su consentimiento.',
      },
      {
        heading: '4. Conservación y comunicación',
        text: 'Conservamos los datos durante el tiempo necesario para atenderle y cumplir obligaciones legales. Solo se comparten con proveedores que nos prestan servicios, como correo o alojamiento, o cuando la ley lo exige. Algunos pueden tratarlos fuera del Perú.',
      },
      {
        heading: '5. Sus derechos',
        text: 'Conforme a la Ley 29733, de Protección de Datos Personales, y su reglamento, usted puede ejercer los derechos de acceso, rectificación, cancelación y oposición, así como revocar su consentimiento, escribiendo a contacto@dicope.com.pe. Si no queda conforme, puede acudir a la Autoridad Nacional de Protección de Datos Personales.',
      },
      {
        heading: '6. Seguridad',
        text: 'Aplicamos medidas razonables para proteger los datos contra accesos no autorizados, pérdida o alteración.',
      },
    ],
  },
  {
    id: 'cookies',
    label: 'Política de cookies',
    title: 'Política de cookies',
    sections: [
      {
        heading: '1. Qué son',
        text: 'Las cookies son pequeños archivos que un sitio web guarda en su navegador para recordar información sobre la visita.',
      },
      {
        heading: '2. Uso en este sitio',
        text: 'Actualmente este sitio no utiliza cookies propias ni herramientas de analítica o publicidad. Los sitios de terceros a los que se enlaza pueden usar las suyas.',
      },
      {
        heading: '3. Cambios',
        text: 'Si incorporamos cookies, actualizaremos esta política y solicitaremos su consentimiento cuando corresponda. Usted puede administrarlas o eliminarlas desde la configuración de su navegador.',
      },
    ],
  },
]
