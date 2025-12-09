# Spike: Visualización de PDF en React Native

**Proyecto:** BagTrack App  
**Fecha:** Diciembre 2024  
**Sprint:** Spike - Visualización PDF LIR/CPM

---

## 🎯 Objetivo

Identificar la librería más adecuada para visualizar documentos PDF (LIR/CPM) de forma embebida en la app React Native, sin depender de aplicaciones externas.

---

## 📊 Librerías Evaluadas

| Librería | npm Package | GitHub | Versión Actual |
|----------|-------------|--------|----------------|
| react-native-pdf | `react-native-pdf` | wonday/react-native-pdf | 6.7.7 |
| react-native-view-pdf | `react-native-view-pdf` | rumax/react-native-PDFView | 0.14.0 |
| react-native-pdf-renderer | `react-native-pdf-renderer` | douglasjunior/react-native-pdf-renderer | 1.1.0 |
| react-native-pdf-jsi | `react-native-pdf-jsi` | 126punith/react-native-pdf-jsi | 0.2.x |

---

## 📈 1. Mantenimiento y Salud del Proyecto

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Último commit** | Oct 2024 ✅ | +12 meses ❌ | +2.7 años ❌ | Dic 2024 ✅ |
| **Issues respondidos** | ✅ Activo | ❌ Sin respuesta | ❌ Abandonado | ⚠️ Pocos |
| **PRs atendidos** | ✅ Sí | ❌ No | ❌ No | ⚠️ Limitado |
| **Changelog** | ✅ Completo | ⚠️ Básico | ⚠️ Básico | ⚠️ Nuevo |
| **Roadmap** | ⚠️ No oficial | ❌ No existe | ❌ No existe | ❌ No existe |
| **Estado** | ✅ Activo | ❌ Inactivo | ❌ Abandonado | ⚠️ Muy nuevo |

---

## 📦 2. Popularidad y Adopción

| Métrica | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|---------|------------------|----------------------|---------------------------|---------------------|
| **Descargas/semana** | ~256,000 ✅ | ~7,000 ⚠️ | ~500 ❌ | ~100 ❌ |
| **GitHub Stars** | ~1,500 ✅ | ~305 ⚠️ | ~150 ❌ | ~50 ❌ |
| **Forks** | ~400+ | ~96 | ~40 | ~10 |
| **Dependientes npm** | Alto ✅ | Bajo | Muy bajo | Mínimo |
| **Uso en producción** | ✅ Probado | ⚠️ Limitado | ❌ Poco usado | ❌ Experimental |

---

## 🔬 3. Calidad Técnica

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Unit Tests** | ⚠️ Básicos | ✅ Jest incluido | ❌ No tiene | ⚠️ Básicos |
| **Semver** | ✅ Sí | ✅ Sí | ✅ Sí | ⚠️ Pre-1.0 |
| **Changelog** | ✅ Completo | ⚠️ Básico | ⚠️ Mínimo | ⚠️ Nuevo |
| **CI/CD** | ✅ GitHub Actions | ✅ CircleCI | ❌ No tiene | ⚠️ Básico |
| **Linting** | ✅ ESLint | ✅ ESLint | ⚠️ Básico | ✅ ESLint |
| **Code Review** | ✅ Activo | ❌ Inactivo | ❌ Inactivo | ⚠️ Limitado |

---

## 🔒 4. Seguridad

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Vulnerabilidades** | ✅ Ninguna | ✅ Ninguna | ✅ Ninguna | ✅ Ninguna |
| **Dependencias** | 1 (blob-util) | 0 | 0 | 1+ |
| **Auditoría npm** | ✅ Limpio | ✅ Limpio | ✅ Limpio | ⚠️ No verificado |
| **Deps actualizadas** | ✅ Sí | ❌ Desactualizadas | ❌ Desactualizadas | ✅ Sí |
| **Última revisión** | Reciente ✅ | Desactualizado ❌ | Desactualizado ❌ | Reciente ✅ |

---

## 📜 5. Licencia

| Librería | Licencia | Uso Comercial | Compatibilidad |
|----------|----------|---------------|----------------|
| react-native-pdf | **MIT** ✅ | ✅ Permitido | ✅ Compatible |
| react-native-view-pdf | **MIT** ✅ | ✅ Permitido | ✅ Compatible |
| react-native-pdf-renderer | **MIT** ✅ | ✅ Permitido | ✅ Compatible |
| react-native-pdf-jsi | **MIT** ✅ | ✅ Permitido | ✅ Compatible |

---

## ⚙️ 6. Compatibilidad con Stack

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **React Native 0.80** | ✅ Compatible | ⚠️ No verificado | ❌ No compatible | ✅ Compatible |
| **React 19** | ✅ Compatible | ⚠️ No verificado | ❌ No compatible | ✅ Compatible |
| **iOS** | ✅ PDFKit nativo | ✅ PDFKit nativo | ✅ PDFKit nativo | ✅ PDFKit nativo |
| **Android** | ✅ PdfRenderer | ✅ PdfRenderer | ✅ PdfRenderer | ✅ PdfRenderer |
| **Expo** | ❌ Solo Bare | ❌ Solo Bare | ❌ Solo Bare | ❌ Solo Bare |
| **TypeScript** | ✅ Tipos incluidos | ✅ Tipos incluidos | ⚠️ Tipos básicos | ✅ Tipos incluidos |
| **New Architecture** | ⚠️ En progreso | ❌ No soportado | ❌ No soportado | ✅ JSI nativo |
| **Node >= 20** | ✅ Sí | ✅ Sí | ✅ Sí | ✅ Sí |

---

## 📏 7. Tamaño y Rendimiento

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Tamaño bundle** | ~150KB + deps | ~80KB | ~60KB | ~100KB |
| **Dependencias extra** | 1 (blob-util) | 0 | 0 | 1+ |
| **PDFs grandes (>10MB)** | ✅ Eficiente | ⚠️ Puede fallar | ⚠️ Limitado | ✅ Muy eficiente |
| **Uso de memoria** | ✅ Optimizado | ⚠️ Básico | ⚠️ Básico | ✅ ~2MB constante |
| **Renderizado** | Nativo ✅ | Nativo ✅ | Nativo ✅ | JSI + Nativo ✅ |
| **Velocidad carga** | ✅ Rápido | ⚠️ Normal | ⚠️ Normal | ✅ 80x más rápido* |

*Según documentación del autor, no verificado independientemente.

---

## 👨‍💻 8. Experiencia de Desarrollo (DX)

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Documentación** | ✅ Extensa | ⚠️ Básica | ⚠️ Mínima | ⚠️ En desarrollo |
| **Ejemplos** | ✅ Múltiples | ✅ Demo incluido | ⚠️ Básico | ⚠️ Básico |
| **API consistente** | ✅ Sí | ✅ Sí | ✅ Sí | ✅ Sí |
| **Instalación** | 2 pasos | 1 paso | 1 paso | 2+ pasos |
| **Debugging** | ✅ Logs útiles | ⚠️ Limitado | ⚠️ Limitado | ⚠️ Limitado |
| **Comunidad/Soporte** | ✅ Activa | ❌ Inactiva | ❌ Inactiva | ⚠️ Pequeña |

---

## 📝 9. TypeScript

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **Tipos incluidos** | ✅ Sí | ✅ Sí | ⚠️ Parcial | ✅ Sí |
| **@types necesario** | ❌ No | ❌ No | ⚠️ Posible | ❌ No |
| **Tipos actualizados** | ✅ Sí | ❌ Desactualizados | ❌ Desactualizados | ✅ Sí |
| **Generics** | ✅ Buena | ⚠️ Básica | ❌ No | ✅ Buena |
| **IntelliSense** | ✅ Completo | ⚠️ Parcial | ⚠️ Parcial | ✅ Completo |

---

## 🔄 10. Riesgo de Lock-in

| Criterio | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|----------|------------------|----------------------|---------------------------|---------------------|
| **API estándar** | ✅ Props comunes | ✅ Props comunes | ✅ Props comunes | ⚠️ API propia |
| **Facilidad migración** | ✅ Fácil | ✅ Fácil | ✅ Fácil | ⚠️ Media |
| **Alternativas** | ✅ Varias | ✅ Varias | ✅ Varias | ⚠️ Pocas |
| **Código propietario** | ❌ No | ❌ No | ❌ No | ❌ No |
| **Vendor lock-in** | ✅ Bajo | ✅ Bajo | ✅ Bajo | ⚠️ Medio |

---

## ✅ Cumplimiento de Requerimientos Funcionales

| Requerimiento | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|---------------|------------------|----------------------|---------------------------|---------------------|
| PDF embebido | ✅ | ✅ | ✅ | ✅ |
| Sin apps externas | ✅ | ✅ | ✅ | ✅ |
| Carga desde URL | ✅ + cache | ✅ | ❌ Solo local | ✅ |
| Carga desde base64 | ✅ | ✅ | ❌ No | ✅ |
| Scroll vertical | ✅ Fluido | ✅ | ✅ | ✅ |
| Zoom (pinch) | ✅ | ✅ | ✅ | ✅ |
| Manejo errores | ✅ Callbacks | ✅ Callbacks | ⚠️ Básico | ✅ Callbacks |
| iOS + Android | ✅ | ✅ | ✅ | ✅ |
| Bajo recursos | ✅ | ⚠️ | ⚠️ | ✅ |
| PDFs protegidos | ✅ Password | ❌ No | ❌ No | ✅ |

---

## 📊 Matriz de Decisión Final

| Criterio (Peso) | react-native-pdf | react-native-view-pdf | react-native-pdf-renderer | react-native-pdf-jsi |
|-----------------|------------------|----------------------|---------------------------|---------------------|
| Mantenimiento (20%) | 10 | 4 | 2 | 8 |
| Popularidad (10%) | 10 | 5 | 3 | 2 |
| Calidad técnica (15%) | 8 | 7 | 4 | 7 |
| Seguridad (15%) | 9 | 7 | 6 | 7 |
| Compatibilidad (15%) | 9 | 6 | 4 | 9 |
| Rendimiento (10%) | 9 | 6 | 6 | 10 |
| DX (10%) | 9 | 6 | 4 | 5 |
| TypeScript (5%) | 9 | 6 | 5 | 8 |
| **TOTAL PONDERADO** | **9.1/10** ✅ | **5.7/10** | **4.0/10** | **7.2/10** |

---

## 🏆 Ranking Final

| Posición | Librería | Puntuación | Recomendación |
|----------|----------|------------|---------------|
| 🥇 **1°** | **react-native-pdf** | **9.1/10** | ✅ **SELECCIONADA** |
| 🥈 2° | react-native-pdf-jsi | 7.2/10 | ⚠️ Alternativa futura |
| 🥉 3° | react-native-view-pdf | 5.7/10 | ❌ No recomendada |
| 4° | react-native-pdf-renderer | 4.0/10 | ❌ Abandonada |

---

## ✅ Librería Seleccionada: `react-native-pdf`

### Justificación Principal

1. **Mantenimiento activo** - Commits recientes (Oct 2024), issues respondidos
2. **Alta adopción** - +256K descargas semanales, probada en producción
3. **Compatibilidad** - Funciona con React Native 0.80 y React 19
4. **Rendimiento** - Manejo eficiente de PDFs grandes
5. **Documentación** - Extensa con múltiples ejemplos
6. **Cumple 100%** de los requerimientos funcionales

### ¿Por qué no las otras?

| Librería | Razón de descarte |
|----------|-------------------|
| react-native-view-pdf | Sin mantenimiento (+12 meses), baja adopción |
| react-native-pdf-renderer | Abandonada (+2.7 años), no soporta URL/base64 |
| react-native-pdf-jsi | Muy nueva, comunidad pequeña, riesgo alto |

---

## ⚠️ Limitaciones Identificadas

| Limitación | Impacto | Mitigación |
|------------|---------|------------|
| No compatible Expo Managed | Bajo | Usar bare workflow |
| Requiere `react-native-blob-util` | Bajo | Dependencia estable |
| PDFs >50MB lentos | Bajo | Optimizar en backend |
| New Architecture parcial | Medio | Monitorear actualizaciones |

---

## 🔧 Instalación

```bash
yarn add react-native-pdf react-native-blob-util
cd ios && pod install
```

---

## 💻 Código de Implementación

```tsx
import Pdf from 'react-native-pdf';

<Pdf
  source={{ uri: pdfUrl, cache: true }}
  onLoadComplete={(pages) => console.log(`Páginas: ${pages}`)}
  onLoadProgress={(percent) => console.log(`Progreso: ${percent}%`)}
  onError={(error) => mostrarError(error)}
  style={{ flex: 1 }}
/>
```

---

## 🔄 Integración: Flujo "Ver LIR" / "Ver CPM"

```
Home → API (URL/base64) → PDFViewer → Botón "Volver" → goBack()
```

---

## 📁 Entregables POC

- ✅ Componente `PDFViewer` reutilizable
- ✅ Soporte URL y base64
- ✅ Manejo de errores con UI fallback
- ✅ Modo portrait y landscape
- ✅ Código fuente en repositorio

---

## ✅ Conclusión

**`react-native-pdf`** es la opción recomendada por cumplir todos los criterios de evaluación con la puntuación más alta (9.1/10).

**Recomendación:** ✅ Aprobado para integración

---

## 📚 Referencias

- [react-native-pdf (GitHub)](https://github.com/wonday/react-native-pdf)
- [react-native-view-pdf (GitHub)](https://github.com/rumax/react-native-PDFView)
- [react-native-pdf-renderer (GitHub)](https://github.com/douglasjunior/react-native-pdf-renderer)
- [react-native-pdf-jsi (GitHub)](https://github.com/126punith/react-native-pdf-jsi)
- [npm: react-native-pdf](https://www.npmjs.com/package/react-native-pdf)
