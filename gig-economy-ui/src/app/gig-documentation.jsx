import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';

const DOCUMENTATION_TYPES = [
  'Delivery Drop-Off',
  'Job-Site Condition',
  'Item Verification',
];

export default function GigDocumentationScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState('Delivery Drop-Off');
  const [capturedImageUri, setCapturedImageUri] = useState('');
  const [capturedTime, setCapturedTime] = useState('');
  const [cameraPermission, setCameraPermission] = useState(null);
  const [cameraMessage, setCameraMessage] = useState('Checking current camera permission state...');

  async function syncCameraPermission() {
    try {
      const permission = await ImagePicker.getCameraPermissionsAsync();
      setCameraPermission(permission);

      if (permission.granted) {
        setCameraMessage('Camera access is granted. You can capture gig documentation when ready.');
      } else if (permission.status === 'undetermined') {
        setCameraMessage('Camera permission has not been requested yet on this device.');
      } else if (permission.canAskAgain) {
        setCameraMessage('Camera access is not granted yet. You can request access again.');
      } else {
        setCameraMessage('Camera access is denied and the app cannot request it again right now.');
      }

      return permission;
    } catch (error) {
      console.error('camera permission check failed', error);
      setCameraMessage('Camera permission could not be checked cleanly in this environment.');
      return null;
    }
  }

  useEffect(() => {
    syncCameraPermission();
  }, []);

  async function handleRequestCameraAccess() {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      setCameraPermission(permission);

      if (permission.granted) {
        setCameraMessage('Camera access granted. You can open the camera now.');
        return;
      }

      if (permission.canAskAgain) {
        setCameraMessage('Camera access was denied. You can try the permission request again.');
        return;
      }

      setCameraMessage('Camera access is denied and the app cannot request it again right now.');
    } catch (error) {
      console.error('camera permission request failed', error);
      setCameraMessage('The permission request could not complete in this environment.');
    }
  }

  async function handleOpenCamera() {
    try {
      const permission = cameraPermission ?? (await syncCameraPermission());

      if (!permission?.granted) {
        setCameraMessage('Camera access is not granted yet. Use the permission action first.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });

      if (result.canceled) {
        setCameraMessage('Camera opened, but no photo was captured.');
        return;
      }

      if (result.assets && result.assets.length > 0) {
        setCapturedImageUri(result.assets[0].uri);
        setCapturedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        setCameraMessage(`${selectedType} photo captured and saved to local screen state.`);
      }
    } catch (error) {
      console.error('camera capture failed', error);
      setCameraMessage('Camera hardware is unavailable or could not be opened on this device.');
    }
  }

  function getPermissionLabel() {
    if (!cameraPermission) {
      return 'Not checked yet';
    }

    if (cameraPermission.granted) {
      return 'Granted';
    }

    if (cameraPermission.status === 'undetermined') {
      return 'Not decided yet';
    }

    if (cameraPermission.canAskAgain) {
      return 'Denied, but retryable';
    }

    return 'Denied and locked';
  }

  function getPermissionGuidance() {
    if (!cameraPermission) {
      return 'Checking current camera permission state on this device.';
    }

    if (cameraPermission.granted) {
      return 'Camera access is available to capture delivery drop-off or job-site condition proof.';
    }

    if (cameraPermission.status === 'undetermined') {
      return 'Request camera access when you are ready to capture gig documentation.';
    }

    if (cameraPermission.canAskAgain) {
      return 'Permission was denied, but you can request camera access again before capturing.';
    }

    return 'Camera permission is locked in device settings. Enable it in system settings and refresh permission state.';
  }

  return (
    <ScrollView style={styles.safeArea} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Gig Documentation</Text>
        <Text style={styles.title}>Work Proof & Condition Check</Text>
        <Text style={styles.body}>
          Capture photo documentation for delivery drop-offs, job-site conditions, or item verification to support your active gig records.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Signed-in worker</Text>
        <Text style={styles.summaryValue}>{user?.name || 'Authenticated Worker'}</Text>
        <Text style={styles.summaryBody}>
          Select a documentation category below before capturing visual proof for your shift.
        </Text>

        <View style={styles.chipRow}>
          {DOCUMENTATION_TYPES.map((type) => {
            const isSelected = selectedType === type;
            return (
              <Pressable
                key={type}
                style={isSelected ? styles.activeChip : styles.inactiveChip}
                onPress={() => setSelectedType(type)}
              >
                <Text style={isSelected ? styles.activeChipLabel : styles.inactiveChipLabel}>
                  {type}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.permissionCard}>
        <View style={styles.permissionHeader}>
          <Text style={styles.permissionLabel}>Camera permission state</Text>
          <Ionicons
            name={cameraPermission?.granted ? 'shield-checkmark-outline' : 'camera-outline'}
            size={18}
            color={cameraPermission?.granted ? '#10B981' : '#94A3B8'}
          />
        </View>
        <Text style={styles.permissionValue}>{getPermissionLabel()}</Text>
        <Text style={styles.permissionBody}>{getPermissionGuidance()}</Text>
        <Text style={styles.permissionNote}>{cameraMessage}</Text>
      </View>

      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>Captured gig documentation</Text>
        {capturedImageUri ? (
          <>
            <Image source={{ uri: capturedImageUri }} style={styles.previewImage} />
            <View style={styles.resultRow}>
              <Ionicons name="checkmark-circle" size={18} color="#10B981" />
              <Text style={styles.resultTitle}>{selectedType} Verified</Text>
            </View>
            <Text style={styles.previewBody}>
              Captured at {capturedTime}. Visual proof is ready to support your completed gig task.
            </Text>
          </>
        ) : (
          <View style={styles.emptyPreview}>
            <Ionicons name="image-outline" size={32} color="#475569" />
            <Text style={styles.emptyPreviewText}>
              No photo captured yet. Open the camera to document your {selectedType.toLowerCase()}.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.buttonRow}>
        {cameraPermission?.granted ? (
          <Pressable style={styles.button} onPress={handleOpenCamera}>
            <Ionicons name="camera-outline" size={18} color="#022C22" />
            <Text style={styles.buttonLabel}>Open camera</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.button} onPress={handleRequestCameraAccess}>
            <Ionicons name="key-outline" size={18} color="#022C22" />
            <Text style={styles.buttonLabel}>Request camera access</Text>
          </Pressable>
        )}

        <Pressable
          style={styles.secondaryAction}
          onPress={() => {
            setCapturedImageUri('');
            setCapturedTime('');
            setCameraMessage('Preview cleared from local screen state.');
          }}
        >
          <Text style={styles.secondaryActionLabel}>Clear preview</Text>
        </Pressable>
      </View>

      <View style={styles.buttonRow}>
        <Pressable style={styles.secondaryAction} onPress={() => syncCameraPermission()}>
          <Text style={styles.secondaryActionLabel}>Refresh permission state</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryButtonLabel}>Back to dashboard</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 16,
  },
  header: {
    gap: 4,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#10B981',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#94A3B8',
  },
  summaryCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    backgroundColor: '#1E293B',
    gap: 8,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  summaryBody: {
    fontSize: 13,
    lineHeight: 19,
    color: '#94A3B8',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  activeChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#10B981',
  },
  activeChipLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#022C22',
  },
  inactiveChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  inactiveChipLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  permissionCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    borderRadius: 14,
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    gap: 6,
  },
  permissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  permissionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6EE7B7',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  permissionValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  permissionBody: {
    fontSize: 13,
    lineHeight: 19,
    color: '#CBD5E1',
  },
  permissionNote: {
    fontSize: 12,
    lineHeight: 18,
    color: '#6EE7B7',
  },
  previewCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    backgroundColor: '#1E293B',
    gap: 10,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  previewImage: {
    width: '100%',
    height: 230,
    borderRadius: 10,
    backgroundColor: '#0F172A',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6EE7B7',
  },
  previewBody: {
    fontSize: 13,
    lineHeight: 19,
    color: '#CBD5E1',
  },
  emptyPreview: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    borderStyle: 'dashed',
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 8,
  },
  emptyPreviewText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#94A3B8',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#10B981',
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#022C22',
  },
  secondaryAction: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  secondaryActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
  },
  secondaryButtonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6EE7B7',
  },
});