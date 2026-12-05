# Ejemplo GOB.PE - Informe Ampliado (UPN)

Proyecto educativo; no es un sitio ni un servicio oficial del Estado peruano.

## Ejecutar

1. Instalar Node.js.
2. Abrir esta carpeta en la terminal.
3. Ejecutar `npm install` y `npm start`.
4. Visitar http://localhost:3000 y consultar `TR-100` o `TR-200`.

El CSS de Bootstrap se obtiene de un CDN; para ver los estilos completos se requiere conexión a Internet.

## GET

- `GET http://localhost:3000/api/tramites/TR-100` → 200
- `GET http://localhost:3000/api/tramites/TR-999` → 404

## POST protegido (para evidenciar la rúbrica)

En macOS o Linux ejecutar `DEMO_TOKEN=clave-local npm start` y en otra terminal:

```bash
curl -i -X POST http://localhost:3000/api/seguimiento \
 -H 'Content-Type: application/json' \
 -H 'Authorization: Bearer clave-local' \
 -d '{"codigo":"TR-100"}'
```

La operación simula la recepción, no guarda registros ni está disponible en la interfaz pública. No introduzca datos reales. No utilice este token compartido en producción.

## Accesibilidad y privacidad

El formulario tiene `label`, mensajes con `role=status` y `aria-live`, foco visible, acceso por teclado y enlace para saltar al contenido. Probar manualmente en celular y con VoiceOver/NVDA. No se recopilan datos personales.
