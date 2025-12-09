/**
 * HomeScreen - Pantalla principal de la POC
 *
 * Permite seleccionar diferentes fuentes de PDF para probar:
 * - PDF desde URL pública
 * - PDF desde base64 (simulado)
 * - PDF que genera error (para probar fallback)
 */

import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { PDFSource } from '../types/pdf';

interface HomeScreenProps {
  onSelectPDF: (source: PDFSource, title: string, horizontal?: boolean) => void;
}

// URLs de PDFs de prueba públicos
const PDF_SAMPLES = {
  // PDF simple de prueba - Modo Landscape
  sample1: {
    uri: 'https://firebasestorage.googleapis.com/v0/b/sp-co-plat-baggage-dev-edcc-pdf-poc/o/GLIR_SCL_MIA_2025-09-03_V3.pdf?alt=media&token=7e9c71a0-0448-4fed-a3b1-0e0bc48ba8c5',
    title: 'PDF Landscape (Horizontal)',
    horizontal: true,
  },
  // PDF multipágina - Modo Portrait (vertical)
  sample2: {
    uri: 'https://firebasestorage.googleapis.com/v0/b/sp-co-plat-baggage-dev-edcc-pdf-poc/o/LIR_SCL_MIA_2025-09-03_V3.pdf?alt=media&token=8c0008b2-64e2-4361-b87c-63f2bc4ba846',
    title: 'PDF Portrait (Vertical)',
    horizontal: false,
  },
  // URL inválida para probar error handling
  errorSample: {
    uri: 'https://example.com/nonexistent.pdf',
    title: 'PDF Inválido (Error Test)',
    horizontal: false,
  },
};

// Ejemplo de PDF en base64 (mini PDF de prueba)
const SAMPLE_BASE64_PDF =
  'JVBERi0xLjQKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKL01lZGlhQm94IFswIDAgNjEyIDc5Ml0KPj4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovUmVzb3VyY2VzIDw8Ci9Gb250IDw8Ci9GMSA0IDAgUgo+Pgo+PgovQ29udGVudHMgNSAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1R5cGUxCi9CYXNlRm9udCAvSGVsdmV0aWNhCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9MZW5ndGggNDQKPj4Kc3RyZWFtCkJUCi9GMSAyNCBUZgoxMDAgNzAwIFRkCihQT0MgUERGIFZpZXdlcikgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDA1OCAwMDAwMCBuIAowMDAwMDAwMTQ3IDAwMDAwIG4gCjAwMDAwMDAyNzQgMDAwMDAgbiAKMDAwMDAwMDM1NCAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDYKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjQ0OQolJUVPRgo=';

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectPDF }) => {
  const handleSelectURL = (key: keyof typeof PDF_SAMPLES) => {
    const sample = PDF_SAMPLES[key];
    onSelectPDF(
      { uri: sample.uri, cache: true },
      sample.title,
      sample.horizontal,
    );
  };

  const handleSelectBase64 = () => {
    onSelectPDF({ base64: SAMPLE_BASE64_PDF }, 'PDF desde Base64', false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>📄 PDF Viewer POC</Text>
          <Text style={styles.subtitle}>
            Prueba de concepto para visualización de documentos PDF
          </Text>
        </View>

        {/* Sección: Cargar desde URL */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cargar desde URL</Text>
          <Text style={styles.sectionDescription}>
            Prueba la carga de PDFs desde URLs públicas
          </Text>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleSelectURL('sample1')}
            accessibilityLabel="Cargar PDF en modo landscape"
            accessibilityRole="button"
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>📐</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {PDF_SAMPLES.sample1.title}
              </Text>
              <Text style={styles.optionSubtitle} numberOfLines={1}>
                {PDF_SAMPLES.sample1.uri}
              </Text>
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleSelectURL('sample2')}
            accessibilityLabel="Cargar PDF multipágina"
            accessibilityRole="button"
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>📑</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {PDF_SAMPLES.sample2.title}
              </Text>
              <Text style={styles.optionSubtitle} numberOfLines={1}>
                {PDF_SAMPLES.sample2.uri}
              </Text>
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Sección: Cargar desde Base64 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cargar desde Base64</Text>
          <Text style={styles.sectionDescription}>
            Simula la carga de un PDF recibido en formato base64
          </Text>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={handleSelectBase64}
            accessibilityLabel="Cargar PDF desde base64"
            accessibilityRole="button"
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>📦</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>PDF desde Base64</Text>
              <Text style={styles.optionSubtitle}>
                Documento embebido en memoria
              </Text>
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Sección: Prueba de errores */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Prueba de Errores</Text>
          <Text style={styles.sectionDescription}>
            Verifica el manejo de errores con una URL inválida
          </Text>

          <TouchableOpacity
            style={[styles.optionButton, styles.errorOption]}
            onPress={() => handleSelectURL('errorSample')}
            accessibilityLabel="Probar manejo de errores"
            accessibilityRole="button"
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>⚠️</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {PDF_SAMPLES.errorSample.title}
              </Text>
              <Text style={styles.optionSubtitle}>
                URL inválida para probar fallback
              </Text>
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Info footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Librería: react-native-pdf v6.7.5
          </Text>
          <Text style={styles.footerText}>React Native 0.80.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B0088',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  errorOption: {
    borderWidth: 1,
    borderColor: '#FFCDD2',
    backgroundColor: '#FFF8F8',
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F0F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionIconText: {
    fontSize: 22,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 13,
    color: '#888888',
  },
  optionArrow: {
    fontSize: 18,
    color: '#CCCCCC',
    marginLeft: 8,
  },
  footer: {
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
});

export default HomeScreen;
