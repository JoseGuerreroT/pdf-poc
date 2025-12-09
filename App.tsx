/**
 * PDF Viewer POC - App Principal
 *
 * POC para evaluar la librería react-native-pdf
 * para visualización de documentos LIR y CPM.
 *
 * Criterios de aceptación:
 * ✅ Visualizar PDF embebido en la app
 * ✅ Soporta carga desde URL y base64
 * ✅ Scroll vertical completo
 * ✅ Zoom (pinch-to-zoom)
 * ✅ Botón para retroceder al punto de origen
 * ✅ Manejo de errores con fallback customizado
 * ✅ Compatible con Android e iOS
 */

import React, {useState, useCallback} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import PDFViewer from './src/components/PDFViewer';
import type {PDFSource} from './src/types/pdf';

type Screen = 'home' | 'pdf';

interface AppState {
  screen: Screen;
  pdfSource: PDFSource | null;
  pdfTitle: string;
  pdfHorizontal: boolean;
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    screen: 'home',
    pdfSource: null,
    pdfTitle: '',
    pdfHorizontal: false,
  });

  const handleSelectPDF = useCallback((source: PDFSource, title: string, horizontal?: boolean) => {
    setState({
      screen: 'pdf',
      pdfSource: source,
      pdfTitle: title,
      pdfHorizontal: horizontal ?? false,
    });
  }, []);

  const handleBack = useCallback(() => {
    setState({
      screen: 'home',
      pdfSource: null,
      pdfTitle: '',
      pdfHorizontal: false,
    });
  }, []);

  return (
    <SafeAreaProvider>
      {state.screen === 'home' ? (
        <HomeScreen onSelectPDF={handleSelectPDF} />
      ) : (
        state.pdfSource && (
          <PDFViewer
            source={state.pdfSource}
            onBack={handleBack}
            title={state.pdfTitle}
            horizontal={state.pdfHorizontal}
          />
        )
      )}
    </SafeAreaProvider>
  );
};

export default App;
