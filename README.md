# n8n-nodes-latam-signature

![Signature](https://img.shields.io/badge/E--Signature-7c3aed?style=for-the-badge&logo=docusign&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

Nodos n8n para firma electrónica con proveedores de Latinoamérica.

## ✍️ Proveedores Soportados

| País | Proveedor | Crear | Firmar | Estado | Descargar | Webhook |
|------|-----------|-------|--------|--------|-----------|---------|
| 🇨🇱 Chile | Acepta.com | ✅ | ✅ | ✅ | ✅ | ✅ |
| 🇧🇷 Brasil/LATAM | ZapSign | ✅ | ✅ | ✅ | ✅ | ✅ |
| 🇲🇽 México | Mifiel | ✅ | ✅ | ✅ | ✅ | ✅ |
| 🇧🇷 Brasil | Clicksign | ✅ | ✅ | ✅ | ✅ | ✅ |

## ⚡ Funcionalidades

### Crear Documento
- Subir PDF en Base64 o URL
- Agregar múltiples firmantes
- Definir orden de firma
- Mensaje personalizado
- Fecha límite
- Recordatorios automáticos

### Agregar Firmante
- Nombre, email, teléfono
- RUT/DNI/CURP según país
- Orden de firma
- Tipo: Simple, Avanzada (certificado), OTP (SMS)
- Rol: Firmante, Aprobador, Copia

### Posición de Firma
- Página específica
- Coordenadas X/Y
- Tamaño personalizado

### Estado y Descarga
- Consultar estado en tiempo real
- Descargar documento firmado
- Ver historial de firmas

### Webhooks
- Documento creado
- Documento enviado
- Documento visto
- Documento firmado
- Documento completado
- Documento cancelado/rechazado

## 🔧 Instalación

```bash
npm install n8n-nodes-latam-signature
```

## 🔐 Configuración

### Acepta.com (Chile)
1. Registrarse en [Acepta.com](https://acepta.com/)
2. Obtener API Key y Secret Key
3. Configurar ambiente (sandbox/producción)

### ZapSign (Brasil/LATAM)
1. Registrarse en [ZapSign](https://zapsign.com.br/)
2. Obtener API Token en configuración
3. Tiene plan gratuito para probar

### Mifiel (México)
1. Registrarse en [Mifiel](https://mifiel.com/)
2. Crear aplicación en panel de desarrolladores
3. Obtener App ID y App Secret

### Clicksign (Brasil)
1. Registrarse en [Clicksign](https://clicksign.com/)
2. Obtener Access Token
3. Configurar ambiente

## 📖 Ejemplos de Uso

### Firmar contrato de arriendo
```
Form Trigger → Generate PDF → LATAM Signature (Create) → Send Confirmation Email
```

### Onboarding con firma
```
LATAM Identity (Validate RUT) → LATAM Signature (Create) → Wait for Webhook → Store in Database
```

### Firma masiva de contratos
```
Spreadsheet → Loop → LATAM Signature (Create) → Track Status
```

### E-commerce completo
```
MercadoLibre (Order) → LATAM Signature (Contract) → LATAM Shipping (Create) → Notify Customer
```

## 💰 Comparativa de Precios

| Proveedor | Plan Gratis | Precio por Firma |
|-----------|-------------|------------------|
| Acepta.com | No | ~$1-2 USD |
| ZapSign | 5 docs/mes | ~$0.50 USD |
| Mifiel | Sandbox | ~$1-3 USD |
| Clicksign | Sandbox | ~$1-2 USD |

**vs DocuSign**: $25-45 USD/mes por usuario (ilimitado pero caro)

## 🤝 Contribuir

¡Las contribuciones son bienvenidas!

1. Fork el repositorio
2. Crea tu feature branch
3. Commit tus cambios
4. Push a la branch
5. Abre un Pull Request

## 📄 Licencia

MIT © [Manuel Reyes Bravo](https://github.com/Manuelreyesbravo)

## 🔗 Links

- [Acepta.com](https://acepta.com/)
- [ZapSign Docs](https://docs.zapsign.com.br/)
- [Mifiel Docs](https://docs.mifiel.com/)
- [Clicksign Developers](https://developers.clicksign.com/)
- [n8n Community](https://community.n8n.io/)

---

⭐ Si este nodo te es útil, ¡dale una estrella al repositorio!
