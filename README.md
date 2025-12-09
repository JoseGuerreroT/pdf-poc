# 📄 PDF Viewer POC

Prueba de concepto para visualización de archivos PDF (documentos LIR y CPM) en React Native usando la librería `react-native-pdf`.

## 🎯 Objetivos del Spike

- ✅ Visualizar PDF embebido en la app, sin abrir navegadores o apps externas
- ✅ Soportar carga desde URL y base64
- ✅ Scroll vertical completo del documento
- ✅ Zoom (pinch-to-zoom)
- ✅ Navegación para retroceder fácilmente al punto de origen
- ✅ Manejo de errores con fallback customizado
- ✅ Compatible con Android e iOS

## 📦 Stack Técnico

| Dependencia | Versión | Propósito |
|-------------|---------|-----------|
| react-native | 0.80.0 | Framework principal |
| react | 19.1.0 | UI Library |
| react-native-pdf | ^6.7.5 | Visualizador de PDF |
| react-native-blob-util | ^0.21.2 | Manejo de archivos (dependencia de pdf) |
| react-native-safe-area-context | ^5.4.0 | Safe areas iOS/Android |

## 🚀 Instalación

### Prerrequisitos

- Node.js >= 20.17.0
- Yarn 3.6.4
- Xcode 15+ (para iOS)
- Android Studio con SDK 21+ (para Android)
- CocoaPods (para iOS)

### Pasos de Instalación

```bash
# 1. Navegar al directorio del proyecto
cd PDFViewerPOC

# 2. Instalar dependencias de Node
yarn install

# 3. Para iOS: Instalar pods
cd ios
bundle install
bundle exec pod install
cd ..

# 4. Ejecutar la aplicación

# Android:
yarn android

# iOS:
yarn ios
```

### Configuración Android Adicional

Si experimentas problemas, verifica en `android/build.gradle`:

```gradle
buildscript {
    ext {
        minSdkVersion = 21  // Mínimo requerido
        compileSdkVersion = 34
        targetSdkVersion = 34
    }
}
```

## 📱 Uso del Componente

### Ejemplo Básico - Carga desde URL

```tsx
import PDFViewer from './src/components/PDFViewer';

const MiComponente = () => {
  const handleBack = () => {
    // Navegar hacia atrás
  };

  return (
    <PDFViewer
      source={{ uri: 'https://ejemplo.com/documento.pdf', cache: true }}
      onBack={handleBack}
      title="Mi Documento LIR"
    />
  );
};
```

### Ejemplo - Carga desde Base64

```tsx
<PDFViewer
  source={{ base64: 'JVBERi0xLjQK...' }}
  onBack={handleBack}
  title="Documento CPM"
/>
```

## 🔧 Props del Componente PDFViewer

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `source` | `PDFSource` | ✅ | Fuente del PDF (uri o base64) |
| `onBack` | `() => void` | ✅ | Callback al presionar "Volver" |
| `title` | `string` | ❌ | Título mostrado en el header |

### Tipo PDFSource

```typescript
interface PDFSource {
  uri?: string;      // URL del PDF
  base64?: string;   // Contenido en base64
  cache?: boolean;   // Habilitar cache (solo URLs)
}
```

## 📊 Características Soportadas

| Feature | Soportado | Notas |
|---------|-----------|-------|
| Scroll vertical | ✅ | Nativo, fluido |
| Zoom (pinch) | ✅ | Habilitado por defecto |
| Carga desde URL | ✅ | Con cache opcional |
| Carga desde Base64 | ✅ | Directo en memoria |
| PDFs protegidos | ✅ | Requiere password prop |
| Indicador de páginas | ✅ | Muestra página actual/total |
| Manejo de errores | ✅ | UI de fallback personalizable |
| Indicador de carga | ✅ | Spinner mientras descarga |

## ⚠️ Limitaciones Conocidas

1. **Expo**: No compatible con Expo Managed Workflow (requiere eject o bare workflow)
2. **PDFs muy grandes**: Archivos >50MB pueden experimentar lentitud
3. **Linking nativo**: Requiere instalación de pods y configuración Android

## 🗂️ Estructura del Proyecto

```
PDFViewerPOC/
├── src/
│   ├── components/
│   │   ├── PDFViewer.tsx      # Componente principal del visor
│   │   └── index.ts           # Exports
│   ├── screens/
│   │   └── HomeScreen.tsx     # Pantalla de demo
│   └── types/
│       └── pdf.ts             # Tipos TypeScript
├── App.tsx                    # Entry point
├── package.json
└── README.md
```

## 🔄 Integración en Flujo "Ver LIR" / "Ver CPM"

### Ejemplo de Integración con React Navigation

```tsx
// En tu stack navigator
import { PDFViewer } from './src/components';

// Screen definition
<Stack.Screen 
  name="PDFViewer" 
  component={PDFViewerScreen} 
  options={{ headerShown: false }}
/>

// PDFViewerScreen.tsx
const PDFViewerScreen = ({ route, navigation }) => {
  const { pdfUrl, documentTitle } = route.params;

  return (
    <PDFViewer
      source={{ uri: pdfUrl, cache: true }}
      onBack={() => navigation.goBack()}
      title={documentTitle}
    />
  );
};

// Desde HomeScreen o cualquier otra pantalla
const handleVerLIR = (lirUrl: string) => {
  navigation.navigate('PDFViewer', {
    pdfUrl: lirUrl,
    documentTitle: 'Documento LIR',
  });
};

const handleVerCPM = (cpmBase64: string) => {
  navigation.navigate('PDFViewer', {
    pdfBase64: cpmBase64,
    documentTitle: 'Documento CPM',
  });
};
```

## 📋 Checklist de Evaluación

- [x] Visualiza PDF embebido sin apps externas
- [x] Soporta URL y base64
- [x] Scroll vertical fluido
- [x] Zoom funcional
- [x] Navegación de retroceso
- [x] Manejo de errores con fallback
- [x] Compatible iOS y Android
- [x] Bajo consumo de recursos
- [x] Librería con soporte activo (MIT license)

## 📄 Licencia

MIT - Para uso interno LATAM Airlines
