import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from './GlassCard';

export default function AudienceJokerModal({ 
  visible, 
  onClose, 
  correctIndex, 
  eliminatedIndices, 
  lang 
}) {
  const isTr = lang === 'tr';
  const [votes, setVotes] = useState([0, 0, 0, 0]);

  useEffect(() => {
    if (visible) {
      // Calculate realistic voting results
      const total = 100;
      let tempVotes = [0, 0, 0, 0];
      
      const activeIndices = [0, 1, 2, 3].filter(idx => !eliminatedIndices.includes(idx));
      
      if (activeIndices.length === 2) {
        // 50:50 was used
        const mainWeight = Math.floor(Math.random() * 25) + 60; // 60-85% for correct or smart choice
        const otherWeight = total - mainWeight;

        if (activeIndices.includes(correctIndex)) {
          tempVotes[correctIndex] = mainWeight;
          const otherIdx = activeIndices.find(idx => idx !== correctIndex);
          tempVotes[otherIdx] = otherWeight;
        } else {
          // Fallback if correct is somehow not active
          tempVotes[activeIndices[0]] = mainWeight;
          tempVotes[activeIndices[1]] = otherWeight;
        }
      } else {
        // All options are active
        const mainWeight = Math.floor(Math.random() * 20) + 50; // 50-70% for correct
        let remaining = total - mainWeight;

        tempVotes[correctIndex] = mainWeight;
        
        const otherIndices = [0, 1, 2, 3].filter(idx => idx !== correctIndex);
        
        // Distribute remaining randomly among the other 3
        const w1 = Math.floor(Math.random() * (remaining - 10)) + 2;
        remaining -= w1;
        const w2 = Math.floor(Math.random() * (remaining - 2)) + 1;
        const w3 = remaining - w2;

        tempVotes[otherIndices[0]] = w1;
        tempVotes[otherIndices[1]] = w2;
        tempVotes[otherIndices[2]] = w3;
      }
      
      setVotes(tempVotes);
    }
  }, [visible, correctIndex, eliminatedIndices]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <GlassCard style={styles.card}>
          <View style={styles.iconContainer}>
            <FontAwesome name="bar-chart" size={24} color="#f59e0b" />
          </View>

          <Text style={styles.title}>
            {isTr ? 'Seyirci Kararı' : 'Audience Poll'}
          </Text>
          <Text style={styles.subtitle}>
            {isTr ? 'Seyircilerimizin oylama yüzdeleri:' : 'Audience voting percentages:'}
          </Text>

          {/* Voting Bars */}
          <View style={styles.barsContainer}>
            {['A', 'B', 'C', 'D'].map((label, index) => {
              const pct = votes[index];
              const isEliminated = eliminatedIndices.includes(index);

              return (
                <View key={label} style={styles.barWrapper}>
                  <View style={styles.barLabelRow}>
                    <Text style={styles.optionLabel}>{isTr ? `${label} Şıkkı` : `Option ${label}`}</Text>
                    <Text style={styles.percentageText}>{isEliminated ? '0%' : `${pct}%`}</Text>
                  </View>
                  <View style={styles.barTrack}>
                    <LinearGradient 
                      colors={['#3b82f6', '#fbbf24']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.barFill, 
                        { width: isEliminated ? '0%' : `${pct}%` }
                      ]} 
                    />
                  </View>
                </View>
              );
            })}
          </View>

          <TouchableOpacity style={styles.closeBtnContainer} onPress={onClose}>
            <LinearGradient
              colors={['#fbbf24', '#f59e0b', '#d97706']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.closeBtn}
            >
              <Text style={styles.closeBtnText}>
                {isTr ? 'SORUYA DÖN' : 'RETURN TO GAME'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </GlassCard>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderWidth: 1,
    borderColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 12,
    color: '#93c5fd',
    marginBottom: 20,
    textAlign: 'center',
  },
  barsContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  barWrapper: {
    width: '100%',
  },
  barLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  optionLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#bfdbfe',
  },
  percentageText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  barTrack: {
    height: 10,
    width: '100%',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 5,
  },
  closeBtnContainer: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
  },
  closeBtn: {
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#03040b',
    letterSpacing: 1,
  },
});
