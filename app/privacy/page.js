export const metadata = {
  title: "Política de Privacidad — Creator Intelligence OS",
};

const S = {
  wrap: { maxWidth: 760, margin: "0 auto", padding: "48px 24px 80px", lineHeight: 1.65, color: "#222" },
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 4, color: "#1B1B1D" },
  updated: { fontSize: 13, color: "#8C8C8F", marginBottom: 32 },
  h2: { fontSize: 17, fontWeight: 800, marginTop: 32, marginBottom: 10, color: "#1B1B1D" },
  p: { fontSize: 14.5, marginBottom: 12, color: "#333" },
  ul: { fontSize: 14.5, marginBottom: 12, paddingLeft: 20, color: "#333" },
  contact: { background: "#F4F4F5", border: "1px solid #E3E3E5", borderRadius: 8, padding: 16, marginTop: 8 },
};

export default function PrivacyPolicy() {
  return (
    <div style={S.wrap}>
      <h1 style={S.h1}>Política de Privacidad — Creator Intelligence OS (CIOS)</h1>
      <p style={S.updated}>Última actualización: 29 de julio de 2026</p>

      <p style={S.p}>
        Esta Política de Privacidad describe cómo Creator Intelligence OS (&quot;CIOS&quot;, &quot;nosotros&quot;)
        recopila, usa, almacena y protege la información cuando conectas tu cuenta de Instagram y/o tu
        Página de Facebook a nuestro panel de análisis (&quot;el Servicio&quot;). CIOS es una herramienta de
        análisis para creadores, marcas y agencias que muestra métricas de rendimiento de sus propias
        cuentas de redes sociales.
      </p>

      <h2 style={S.h2}>1. Qué información recopilamos</h2>
      <p style={S.p}>
        Cuando autorizas a CIOS a través del inicio de sesión de Meta (Facebook Login for Business),
        accedemos únicamente a los siguientes datos, y solo de la cuenta que tú mismo conectas:
      </p>
      <ul style={S.ul}>
        <li>Información básica de tu perfil profesional de Instagram: nombre de usuario, número de seguidores, número de publicaciones.</li>
        <li>Lista de tus publicaciones recientes (Reels, carruseles, fotos): fecha, tipo de contenido, enlace público.</li>
        <li>Métricas de rendimiento (Insights) de esas publicaciones: alcance, guardados, me gusta, comentarios, reproducciones.</li>
        <li>Identificador y nombre de la Página de Facebook vinculada a tu cuenta de Instagram, únicamente para establecer la conexión técnica requerida por la API.</li>
      </ul>
      <p style={S.p}>
        No accedemos a mensajes privados, contraseñas, ni datos de pago. No recopilamos datos de personas
        que no hayan autorizado explícitamente la conexión de su propia cuenta.
      </p>

      <h2 style={S.h2}>2. Para qué usamos esta información</h2>
      <ul style={S.ul}>
        <li>Mostrar el Dashboard Inteligente con métricas de tu cuenta (seguidores, alcance, tasa de engagement, publicaciones recientes).</li>
        <li>Generar reportes descargables en PDF sobre el rendimiento de tus publicaciones.</li>
        <li>Calcular comparativas históricas (por ejemplo, &quot;este post vs. tu promedio&quot;) a medida que se acumulan datos a lo largo del tiempo.</li>
      </ul>
      <p style={S.p}>
        No usamos esta información para publicidad, no la vendemos, y no la compartimos con terceros con
        fines comerciales.
      </p>

      <h2 style={S.h2}>3. Dónde se almacena la información</h2>
      <p style={S.p}>
        Los datos de métricas se almacenan de forma segura en nuestra base de datos (Supabase/PostgreSQL),
        alojada por proveedores de infraestructura en la nube con cifrado en tránsito y en reposo. El
        acceso está restringido a los administradores de CIOS mediante autenticación y control de acceso
        por roles.
      </p>

      <h2 style={S.h2}>4. Por cuánto tiempo conservamos los datos</h2>
      <p style={S.p}>
        Conservamos el historial de métricas mientras tu cuenta permanezca conectada al Servicio, para
        poder ofrecer comparativas y tendencias a lo largo del tiempo. Si desconectas tu cuenta o
        solicitas la eliminación de tus datos, los eliminamos según se describe en la sección 6.
      </p>

      <h2 style={S.h2}>5. Con quién compartimos información</h2>
      <p style={S.p}>
        No compartimos tus datos con terceros, salvo con proveedores de infraestructura estrictamente
        necesarios para operar el Servicio (por ejemplo, hosting y base de datos), quienes procesan la
        información únicamente en nuestro nombre y bajo obligaciones de confidencialidad. No vendemos
        datos a anunciantes ni a terceros.
      </p>

      <h2 style={S.h2}>6. Cómo eliminar tus datos</h2>
      <p style={S.p}>
        Puedes revocar el acceso de CIOS en cualquier momento desde la configuración de tu cuenta de
        Meta (Configuración → Aplicaciones y sitios web), o solicitarnos directamente la eliminación de
        tus datos. Consulta los pasos detallados en nuestra{" "}
        <a href="/data-deletion" style={{ color: "#E8503C" }}>página de instrucciones de eliminación de datos</a>.
      </p>

      <h2 style={S.h2}>7. Tus derechos</h2>
      <p style={S.p}>
        Puedes solicitar acceso a los datos que tenemos sobre tu cuenta, su corrección, o su eliminación
        completa, escribiéndonos al contacto indicado abajo. Responderemos en un plazo razonable.
      </p>

      <h2 style={S.h2}>8. Cambios a esta política</h2>
      <p style={S.p}>
        Podemos actualizar esta política ocasionalmente. Publicaremos cualquier cambio en esta misma
        página con una nueva fecha de &quot;Última actualización&quot;.
      </p>

      <h2 style={S.h2}>9. Contacto</h2>
      <div style={S.contact}>
        <p style={{ ...S.p, marginBottom: 4 }}>Creator Intelligence OS</p>
        <p style={{ ...S.p, marginBottom: 0 }}>Correo: hvargas@masquefinanzas.com</p>
      </div>
    </div>
  );
}
