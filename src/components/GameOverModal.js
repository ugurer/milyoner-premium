import React from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from './GlassCard';

export default function GameOverModal({ 
  visible, 
  prize, 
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
          <View style={styles.iconContainer}>
            <FontAwesome name="money" size={28} color="#fbbf24" />
          </View>

          <Text style={styles.title}>
            {isTr ? 'YARIŞMA BİTTİ' : 'GAME OVER'}
          </Text>
          <Text style={styles.subtitle}>
            {isTr ? 'Kazandığınız toplam ödül:' : 'Your total cash prize winnings:'}
          </Text>

          <View style={styles.prizeCard}>
            <Text style={styles.prizeLabel}>
              {isTr ? 'ÖDÜL TUTARI' : 'EARNED PRIZE'}
            </Text>
            <Text style={styles.prizeValue}>{prize}</Text>
          </View>

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.restartBtnContainer} onPress={onRestart}>
              <LinearGradient
                colors={['#fbbf24', '#f59e0b', '#d97706']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.restartBtn}
              >
                <Text style={styles.restartText}>
                  {isTr ? 'Tekrar Yarış' : 'Play Again'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuBtn} onPress={onMainMenu}>
              <Text style={styles.menuText}>
                {isTr ? 'Ana Menü' : 'Main Menu'}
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ef4444',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1.5,
    borderColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 2,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#93c5fd',
    marginBottom: 16,
    textAlign: 'center',
  },
  prizeCard: {
    width: '100%',
    backgroundColor: 'rgba(18, 25, 62, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  prizeLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#60a5fa',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  prizeValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#10b981',
    fontFamily: 'monospace',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  restartBtnContainer: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  restartBtn: {
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restartText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#03040b',
  },
  menuBtn: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: 'rgba(18, 25, 62, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#60a5fa',
  },
});
