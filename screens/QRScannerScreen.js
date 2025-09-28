import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput, Animated } from 'react-native';

export default function QRScannerScreen({ navigation }) {
  const [manualCode, setManualCode] = useState('');
  const [isScanning, setIsScanning] = useState(true);
  const [hasScanned, setHasScanned] = useState(false); // Предотвращаем двойное сканирование
  const scanLineAnim = new Animated.Value(0);

  useEffect(() => {
    startScanning();
    
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const parseQRCode = (data) => {
    // Формат QR: restaurant:BurgerHouse:table:12
    const parts = data.split(':');
    
    if (parts[0] === 'restaurant' && parts.length >= 4) {
      return {
        restaurant: parts[1],
        table: parts[3]
      };
    }
    
    // Если формат другой, пробуем простой парсинг
    return {
      restaurant: 'Burger House',
      table: '12'
    };
  };

  const startScanning = () => {
    setIsScanning(true);
    setHasScanned(false);
    
    // Симулируем сканирование через 2 секунды
    setTimeout(() => {
      if (!hasScanned) {
        setHasScanned(true);
        setIsScanning(false);
        
        // Тестовые данные QR кода
        const qrData = 'restaurant:BurgerHouse:table:12';
        const parsed = parseQRCode(qrData);
        
        // СРАЗУ переходим в меню ресторана без подтверждения
        navigation.replace('RestaurantMenu', {
          restaurant: parsed.restaurant,
          table: parsed.table
        });
      }
    }, 2000);
  };

  const handleManualInput = () => {
    if (manualCode.trim()) {
      // При ручном вводе сразу переходим в меню
      navigation.replace('RestaurantMenu', {
        restaurant: 'Burger House',
        table: manualCode
      });
    }
  };

  const translateY = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 100],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>✕</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>Сканируйте QR на столе</Text>
        
        <TouchableOpacity 
          style={styles.flashButton}
          onPress={() => Alert.alert('Фонарик', 'Включен')}
        >
          <Text style={styles.flashIcon}>🔦</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scanArea}>
        <View style={[styles.cameraPlaceholder, isScanning && styles.cameraActive]}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            
            {isScanning && (
              <Animated.View 
                style={[
                  styles.scanLine,
                  { transform: [{ translateY }] }
                ]} 
              />
            )}
          </View>
          
          {/* Инструкция для тестирования */}
          <View style={styles.testInfo}>
            <Text style={styles.statusText}>
              {isScanning ? '📷 Наведите на QR код' : '✅ QR код распознан'}
            </Text>
            <Text style={styles.testQRText}>
              Тестовый QR: restaurant:BurgerHouse:table:12
            </Text>
          </View>
        </View>

        {!isScanning && (
          <TouchableOpacity 
            style={styles.rescanButton}
            onPress={() => {
              setHasScanned(false);
              startScanning();
            }}
          >
            <Text style={styles.rescanButtonText}>
              🔄 Сканировать другой стол
            </Text>
          </TouchableOpacity>
        )}

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ИЛИ</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.manualInput}>
          <Text style={styles.inputLabel}>Введите номер стола вручную:</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={manualCode}
              onChangeText={setManualCode}
              placeholder="12"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              maxLength={3}
            />
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={handleManualInput}
            >
              <Text style={styles.confirmText}>Перейти</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* QR код для печати */}
      <View style={styles.footer}>
        <View style={styles.qrExample}>
          <Text style={styles.qrTitle}>📱 Создайте QR код на:</Text>
          <Text style={styles.qrLink}>qr-code-generator.com</Text>
          <View style={styles.qrDataBox}>
            <Text style={styles.qrDataLabel}>Данные для QR:</Text>
            <Text style={styles.qrData}>restaurant:BurgerHouse:table:12</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    color: '#374151',
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '700',
  },
  flashButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flashIcon: {
    fontSize: 24,
  },
  scanArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  cameraPlaceholder: {
    height: 300,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    position: 'relative',
    overflow: 'hidden',
  },
  cameraActive: {
    borderColor: '#10B981',
    backgroundColor: '#F0FDF4',
  },
  scanFrame: {
    width: 200,
    height: 200,
    position: 'absolute',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#10B981',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 3,
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
  },
  testInfo: {
    position: 'absolute',
    bottom: 20,
    alignItems: 'center',
  },
  statusText: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  testQRText: {
    color: '#6B7280',
    fontSize: 12,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  rescanButton: {
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  rescanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    color: '#9CA3AF',
    marginHorizontal: 20,
    fontSize: 14,
  },
  manualInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  inputLabel: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    color: '#1F2937',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    textAlign: 'center',
  },
  confirmButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  qrExample: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  qrTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 5,
  },
  qrLink: {
    fontSize: 14,
    color: '#3B82F6',
    marginBottom: 10,
  },
  qrDataBox: {
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  qrDataLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 5,
  },
  qrData: {
    fontSize: 14,
    color: '#1F2937',
    fontFamily: 'monospace',
    fontWeight: '600',
  },
});