export const metadata = {
  title: "Eliminación de Datos — Creator Intelligence OS",
};

const S = {
  wrap: { maxWidth: 760, margin: "0 auto", padding: "48px 24px 80px", lineHeight: 1.65, color: "#222" },
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 4, color: "#1B1B1D" },
  updated: { fontSize: 13, color: "#8C8C8F", marginBottom: 32 },
  h2: { fontSize: 17, fontWeight: 800, marginTop: 32, marginBottom: 10, color: "#1B1B1D" },
  p: { fontSize: 14.5, marginBottom: 12, color: "#333" },
  ol: { fontSize: 14.5, marginBottom: 12, paddingLeft: 20, color: "#333" },
  contact: { background: "#F4F4F5", border: "1px solid #E3E3E5", borderRadius: 8, padding: 16, marginTop: 8 },
};

export default function DataDeletion() {
  return (
    <div style={S.wrap}>
      <h1 style={S.h1}>Instrucciones para eliminar tus datos</h1>
      <p style={S.updated}>Última actualización: 29 de julio de 2026</p>

      <p style={S.p}>
        Si conectaste tu cuenta de Instagram o Facebook a Creator Intelligence OS (&quot;CIOS&quot;) y
        quieres que eliminemos la información que almacenamos sobre tu cuenta, tienes dos formas de
        hacerlo:
      </p>

      <h2 style={S.h2}>Opción 1: Revocar el acceso desde Meta</h2>
      <ol style={S.ol}>
        <li>Entra a Facebook o Instagram con la cuenta que conectaste.</li>
        <li>Ve a Configuración → Aplicaciones y sitios web (o &quot;Apps y sitios web&quot; dentro del Centro de cuentas).</li>
        <li>Busca &quot;CIOS&quot; en la lista de aplicaciones conectadas.</li>
        <li>Selecciona &quot;Eliminar&quot; o &quot;Quitar aplicación&quot;.</li>
      </ol>
      <p style={S.p}>
        Al hacer esto, Meta nos notifica automáticamente y eliminamos de nuestros sistemas todos los
        datos asociados a esa cuenta dentro de los 30 días siguientes.
      </p>

      <h2 style={S.h2}>Opción 2: Solicitud directa</h2>
      <p style={S.p}>
        También puedes escribirnos directamente pidiendo la eliminación de tus datos. Incluye el nombre
        de usuario de Instagram de la cuenta conectada para poder ubicar y borrar tu información.
      </p>
      <div style={S.contact}>
        <p style={{ ...S.p, marginBottom: 4 }}>Creator Intelligence OS</p>
        <p style={{ ...S.p, marginBottom: 0 }}>Correo: hvargas@masquefinanzas.com</p>
      </div>

      <h2 style={S.h2}>Qué se elimina</h2>
      <p style={S.p}>
        Eliminamos permanentemente el historial de métricas, publicaciones y cualquier dato asociado a la
        cuenta de Instagram/Facebook desconectada. No conservamos copias de respaldo más allá del período
        de eliminación indicado arriba.
      </p>

      <p style={S.p}>
        Para más detalle sobre qué datos recopilamos y cómo los usamos mientras tu cuenta está conectada,
        consulta nuestra <a href="/privacy" style={{ color: "#E8503C" }}>Política de Privacidad</a>.
      </p>
    </div>
  );
}
