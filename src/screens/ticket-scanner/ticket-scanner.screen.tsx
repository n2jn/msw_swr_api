import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import MlkitOcr from '@react-native-ml-kit/text-recognition';

interface TextLog {
  id: string;
  timestamp: Date;
  text: string;
  blocks: number;
}

export const TicketScannerScreen: React.FC = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [textLogs, setTextLogs] = useState<TextLog[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const processingRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission().then((result) => {
        if (!result.granted) {
          Alert.alert(
            'Camera Permission',
            'Camera permission is required to scan tickets.',
            [{ text: 'OK' }]
          );
        }
      });
    }
  }, [permission, requestPermission]);

  useEffect(() => {
    // Start periodic frame capture when component mounts
    if (permission?.granted) {
      intervalRef.current = setInterval(() => {
        captureAndProcessFrame();
      }, 2000); // Process every 2 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [permission?.granted]);

  const captureAndProcessFrame = async () => {
    if (processingRef.current || !cameraRef.current) {
      return;
    }

    try {
      processingRef.current = true;
      setIsProcessing(true);

      // Take a picture
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.5,
        skipProcessing: true,
      });

      if (!photo?.uri) {
        return;
      }

      // Process with ML Kit OCR
      const result = await MlkitOcr.recognize(photo.uri);

      if (result.text && result.text.trim().length > 0) {
        const log: TextLog = {
          id: `${Date.now()}-${Math.random()}`,
          timestamp: new Date(),
          text: result.text,
          blocks: result.blocks.length,
        };

        setTextLogs((prev) => [log, ...prev].slice(0, 20)); // Keep last 20 logs
      }
    } catch (error) {
      console.error('OCR Error:', error);
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.permissionText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>
            Camera permission is required to scan tickets
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
        />
        {isProcessing && (
          <View style={styles.processingIndicator}>
            <ActivityIndicator size="small" color="#FFFFFF" />
            <Text style={styles.processingText}>Processing...</Text>
          </View>
        )}
        <View style={styles.cameraOverlay}>
          <Text style={styles.cameraTitle}>Ticket Scanner</Text>
          <Text style={styles.cameraSubtitle}>
            Point camera at ticket to read text
          </Text>
          <Text style={styles.cameraInfo}>
            Auto-scanning every 2 seconds
          </Text>
        </View>
      </View>

      <View style={styles.logsContainer}>
        <View style={styles.logsHeader}>
          <Text style={styles.logsTitle}>Recognized Text</Text>
          <Text style={styles.logsCount}>{textLogs.length} logs</Text>
        </View>

        <ScrollView
          style={styles.logsList}
          contentContainerStyle={styles.logsContent}
          showsVerticalScrollIndicator={true}
        >
          {textLogs.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No text recognized yet. Point camera at text to start scanning.
              </Text>
            </View>
          ) : (
            textLogs.map((log) => (
              <View key={log.id} style={styles.logItem}>
                <View style={styles.logHeader}>
                  <Text style={styles.logTime}>
                    {log.timestamp.toLocaleTimeString()}
                  </Text>
                  <Text style={styles.logBlocks}>{log.blocks} blocks</Text>
                </View>
                <Text style={styles.logText}>{log.text}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  permissionText: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
    marginTop: 16,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  cameraTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cameraSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  cameraInfo: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 4,
  },
  processingIndicator: {
    position: 'absolute',
    top: 100,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  processingText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginLeft: 8,
  },
  logsContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  logsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  logsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  logsCount: {
    fontSize: 14,
    color: '#757575',
  },
  logsList: {
    flex: 1,
  },
  logsContent: {
    padding: 16,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
  },
  logItem: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  logTime: {
    fontSize: 12,
    color: '#757575',
  },
  logBlocks: {
    fontSize: 12,
    color: '#2196F3',
    fontWeight: '600',
  },
  logText: {
    fontSize: 14,
    color: '#212121',
    lineHeight: 20,
  },
});
