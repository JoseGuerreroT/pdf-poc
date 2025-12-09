/**
 * PDFViewer Component
 *
 * Componente para visualizar archivos PDF de forma embebida.
 * Soporta carga desde URL y base64.
 *
 * Criterios de aceptación cubiertos:
 * ✅ Visualizar PDF embebido en la app
 * ✅ Soporta URL y base64
 * ✅ Scroll vertical completo
 * ✅ Botón para retroceder al punto de origen
 * ✅ Manejo de errores con fallback customizado
 */

import React, {useState, useCallback} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Pdf from 'react-native-pdf';
import type {PDFViewerProps, PageInfo, PDFSource} from '../types/pdf';

const PDFViewer: React.FC<PDFViewerProps> = ({source, onBack, title, horizontal = false}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageInfo, setPageInfo] = useState<PageInfo>({current: 1, total: 0});

  // Construir la fuente del PDF según el tipo
  const buildPdfSource = useCallback((): PDFSource => {
    if (source.base64) {
      return {uri: `data:application/pdf;base64,${source.base64}`};
    }
    return {uri: source.uri, cache: source.cache ?? true};
  }, [source]);

  const handleLoadComplete = useCallback(
    (numberOfPages: number, _filePath: string) => {
      console.log(`[PDFViewer] onLoadComplete: ${numberOfPages} páginas`);
      setLoading(false);
      setError(null);
      setPageInfo(prev => ({...prev, total: numberOfPages}));
    },
    [],
  );

  // Callback de progreso - más confiable para detectar cuando termina la carga
  const handleLoadProgress = useCallback((percent: number) => {
    console.log(`[PDFViewer] Progreso de carga: ${percent}%`);
    if (percent >= 1) {
      // Cuando el progreso llega a 100% (1.0), ocultar loading
      setLoading(false);
    }
  }, []);

  const handlePageChanged = useCallback(
    (page: number, numberOfPages: number) => {
      console.log(`[PDFViewer] Página cambiada: ${page}/${numberOfPages}`);
      // Si recibimos este callback, el PDF ya está cargado
      if (loading && numberOfPages > 0) {
        setLoading(false);
      }
      setPageInfo({current: page, total: numberOfPages});
    },
    [loading],
  );

  const handleError = useCallback((err: Error) => {
    setLoading(false);
    setError(err.message || 'Error desconocido al cargar el PDF');
    console.error('[PDFViewer] Error:', err);
  }, []);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header con navegación */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          accessibilityLabel="Volver"
          accessibilityRole="button">
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>Volver</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {title || 'Documento PDF'}
          </Text>
        </View>

        <View style={styles.pageIndicatorContainer}>
          {pageInfo.total > 0 && (
            <Text style={styles.pageIndicator}>
              {pageInfo.current}/{pageInfo.total}
            </Text>
          )}
        </View>
      </View>

      {/* Contenido principal */}
      <View style={styles.content}>
        {/* Indicador de carga */}
        {loading && !error && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#1B0088" />
            <Text style={styles.loadingText}>Cargando documento...</Text>
          </View>
        )}

        {/* Vista de error con fallback customizado */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorIcon}>📄</Text>
            <Text style={styles.errorTitle}>No se pudo cargar el documento</Text>
            <Text style={styles.errorMessage}>{error}</Text>
            <View style={styles.errorActions}>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={handleRetry}
                accessibilityLabel="Reintentar"
                accessibilityRole="button">
                <Text style={styles.retryButtonText}>Reintentar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.backButtonAlt}
                onPress={onBack}
                accessibilityLabel="Volver al inicio"
                accessibilityRole="button">
                <Text style={styles.backButtonAltText}>Volver al inicio</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Visor PDF - Solo se renderiza si no hay error */}
        {!error && (
          <Pdf
            source={buildPdfSource()}
            onLoadComplete={handleLoadComplete}
            onLoadProgress={handleLoadProgress}
            onPageChanged={handlePageChanged}
            onError={handleError}
            enablePaging={horizontal}
            horizontal={horizontal}
            fitPolicy={horizontal ? 2 : 0}
            spacing={horizontal ? 0 : 8}
            enableAntialiasing={true}
            enableAnnotationRendering={true}
            style={styles.pdf}
            trustAllCerts={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    minHeight: 56,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingRight: 8,
  },
  backIcon: {
    fontSize: 20,
    color: '#1B0088',
    marginRight: 4,
  },
  backText: {
    fontSize: 16,
    color: '#1B0088',
    fontWeight: '500',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  pageIndicatorContainer: {
    minWidth: 50,
    alignItems: 'flex-end',
  },
  pageIndicator: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  pdf: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F5F5F5',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    zIndex: 10,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#FFFFFF',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  errorActions: {
    width: '100%',
    maxWidth: 280,
    gap: 12,
  },
  retryButton: {
    backgroundColor: '#1B0088',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  backButtonAlt: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1B0088',
    alignItems: 'center',
  },
  backButtonAltText: {
    color: '#1B0088',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PDFViewer;

