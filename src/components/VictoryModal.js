import React from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from './GlassCard';

export default function VictoryModal({ 
  visible, 
  onRestart, 
  onMainMenu, 
  lang 
}) {
  const isTr = lang === 'tr';

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onMainMenu}
    >
      <View style={styles.overlay}>
        <GlassCard style={styles.card}>
          <View style={styles.crownWrapper}>
            <FontAwesome name="bookmark" size={24} color="#03040b" style={styles.crownBackgroundIcon} />
            <FontAwesome name="crown" size={32} color="#fbbf24" style={styles.crownIcon} />
          </View>

          <Text style={styles.title}>
            {isTr ? 'MİLYONERSİNİZ!' : 'YOU ARE A MILLIONAIRE!'}
          </Text>
          <Text style={styles.subtitle}>
            {isTr ? 'Yapay Zekaya Karşı Kusursuz Zafer!' : 'Flawless Victory Against the AI!'}
          </Text>

          <View style={styles.prizeCard}>
            <Text style={styles.prizeLabel}>
              {isTr ? 'EN BÜYÜK ÖDÜL' : 'GRAND PRIZE'}
            </Text>
            <Text style={styles.prizeValue}>5.000.000 TL</Text>
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity style={styles.restartBtnContainer} onPress={onRestart}>
              <LinearGradient
                colors={['#fbbf24', '#f59e0b', '#d97706']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.restartBtn}
              >
                <Text style={styles.restartText}>
                  {isTr ? 'Yeniden Başla' : 'Play Again'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuBtn} onPress={onMainMenu}>
              <Text style={styles.menuText}>
                {isTr ? 'Ana Menüye Dön' : 'Return to Main Menu'}
              </Text>
            </TouchableOpacity>
          </View>
        </GlassCard>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fbbf24',
    backgroundColor: 'rgba(28, 25, 23, 0.9)', // gold hint background
  },
  crownWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  crownIcon: {
    marginTop: -2,
  },
  crownBackgroundIcon: {
    position: 'absolute',
    opacity: 0.05,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 4,
    textShadowColor: 'rgba(251, 191, 36, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 11,
    color: '#fbbf24',
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 20,
    textAlign: 'center',
  },
  prizeCard: {
    width: '100%',
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    borderWidth: 2,
    borderColor: '#fbbf24',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  prizeLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fbbf24',
    letterSpacing: 2,
    marginBottom: 6,
  },
  prizeValue: {
    fontSize: 32,
    fontWeight: '950',
    color: '#fef08a',
    fontFamily: 'monospace',
  },
  actionContainer: {
    width: '100%',
    gap: 12,
  },
  restartBtnContainer: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  restartBtn: {
    width: '100%',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restartText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#03040b',
    letterSpacing: 1,
  },
  menuBtn: {
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#60a5fa',
  },
});
