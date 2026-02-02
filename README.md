# 🏠 Housing Predictor

Aplicación web para predicción de precios de viviendas usando IA. Construida con Astro y desplegada en Cloudflare Pages.

## 🎯 Características

- **Predicción Individual**: Predice el precio de una vivienda ingresando sus características
- **Mapa Interactivo**: Selecciona ubicación directamente en un mapa con Leaflet
- **Predicción en Lote**: Carga múltiples registros (CSV o JSON) para procesarlos masivamente
- **Interfaz moderna**: Diseño responsivo con Tailwind CSS
- **API ONNX optimizada**: Modelo de aprendizaje automático rápido y eficiente
- **Despliegue serverless**: Hospedado en Cloudflare Pages

## 🛠 Tech Stack

| Componente | Versión |
|-----------|---------|
| Astro | 3.4.3 |
| @astrojs/cloudflare | 7.7.0 |
| Tailwind CSS | 3.4.x |
| Leaflet Maps | 1.9.x |
| Node.js | >=18.0.0 |
| API Backend | Vercel (California Housing) |

## 📋 Estructura del Proyecto

```
src/
├── pages/
│   ├── index.astro              # Página de inicio
│   ├── predict.astro            # Predicción individual
│   └── batch.astro              # Predicción en lote
├── components/
│   ├── PredictionForm.astro     # Formulario individual con mapa
│   ├── BatchPredictionForm.astro # Formulario para lotes
│   └── MapPicker.astro          # Mapa interactivo Leaflet
├── services/
│   └── api.js                   # Cliente de API Housing
├── utils/
│   └── housing.js               # Validaciones y utilidades
├── styles/
│   └── global.css               # Estilos globales con Tailwind
│
astro.config.mjs                 # Configuración Astro + Cloudflare
tailwind.config.mjs              # Configuración Tailwind
package.json                     # Dependencias
example-data.csv                 # Datos de ejemplo CSV
example-data.json                # Datos de ejemplo JSON
```

## 🚀 Desarrollo Local

### Requisitos

- Node.js 18+
- npm o yarn

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

Accede a `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview del build

```bash
npm run preview
```

## 📝 Endpoints de la API

### Predicción Individual

**URL:** `POST https://housing-api-eta.vercel.app/predict`

**Body:**
```json
{
  "longitude": -122.23,
  "latitude": 37.88,
  "housing_median_age": 41.0,
  "total_rooms": 880.0,
  "total_bedrooms": 129.0,
  "population": 322.0,
  "households": 126.0,
  "median_income": 8.3252,
  "ocean_proximity": "NEAR BAY"
}
```

**Response:**
```json
{
  "predicted_price": 452600.0,
  "prediction_range": {...},
  "message": "Predicción exitosa"
}
```

### Predicción en Lote

**URL:** `POST https://housing-api-eta.vercel.app/batch-predict`

**Body:**
```json
{
  "instances": [
    {...},
    {...}
  ]
}
```

**Response:**
```json
{
  "predictions": [452600.0, 543200.0, ...],
  "count": 2
}
```

## 🌐 Despliegue en Cloudflare Pages

### Pasos

1. **Conecta el repositorio**
   - Ve a Cloudflare Pages
   - Selecciona tu repositorio de GitHub

2. **Configura el build**
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Variables de entorno** (si es necesario)
   - No se requieren variables especiales para esta aplicación

4. **Deploy**
   - Cloudflare automáticamente compilará y desplegará

## 📊 Características de la Aplicación

### Predicción Individual (`/predict`)
- Formulario con todos los campos de características
- **🗺️ Mapa interactivo** para seleccionar ubicación
- Clic en el mapa o arrastra el marcador
- Las coordenadas se sincronizan automáticamente
- Validación en tiempo real
- Muestra el precio predicho con formato USD

### Predicción en Lote (`/batch`)
- **Carga archivo**: CSV o JSON
- **Drag & drop**: Arrastra archivos directamente
- **O pega JSON**: Copia datos directamente
- Tabla de resultados con detalles
- **Descarga CSV**: Exporta resultados procesados
- Procesamiento de hasta 1000 registros

## ✅ Validaciones

Las siguientes validaciones se aplican a todas las predicciones:

- **Longitud**: -124.35 a -114.31
- **Latitud**: 32.54 a 41.95
- **Edad mediana de vivienda**: 1 a 52 años
- **Total de habitaciones**: > 0
- **Total de dormitorios**: > 0
- **Población**: > 0
- **Hogares**: > 0
- **Ingreso mediano**: >= 0

## 🔒 Seguridad

- Validación de entrada en el cliente y servidor
- CORS configurado en Cloudflare
- Sin almacenamiento de datos sensibles
- Conexión segura a API backend

## 📱 Responsive Design

La aplicación es completamente responsive y funciona en:
- Desktop
- Tablet
- Mobile

## 🤝 Contribuciones

Para reportar bugs o sugerir mejoras, por favor abre un issue.

## 📄 Licencia

MIT

## 👨‍💻 Autor

Housing Predictor Team

---

**Última actualización:** Febrero 2026
