import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function JokersPanel({ 
  jokersUsed, 
  onUseAudience, 
  onUsePhone, 
  onUseHalf, 
  onUseChange, 
  onRetreat,
  lang,
  disabled
}) {
  const isTr = lang === 'tr';

  return (
    <View style={styles.container}>
      <View style={styles.jokersRow}>
        {/* Audience Joker */}
        <TouchableOpacity 
          style={[styles.jokerButton, jokersUsed.audience && styles.jokerUsed]}
          onPress={onUseAudience}
          disabled={disabled || jokersUsed.audience}
        >
          <FontAwesome 
            name="users" 
            size={16} 
            color={jokersUsed.audience ? 'rgba(59, 130, 246, 0.2)' : '#60a5fa'} 
          />
        </TouchableOpacity>

        {/* Phone Joker */}
        <TouchableOpacity 
          style={[styles.jokerButton, jokersUsed.phone && styles.jokerUsed]}
          onPress={onUsePhone}
          disabled={disabled || jokersUsed.phone}
        >
          <FontAwesome 
            name="phone" 
            size={16} 
            color={jokersUsed.phone ? 'rgba(59, 130, 246, 0.2)' : '#60a5fa'} 
          />
        </TouchableOpacity>

        {/* 50:50 Joker */}
        <TouchableOpacity 
          style={[styles.jokerButton, jokersUsed.half && styles.jokerUsed]}
          onPress={onUseHalf}
          disabled={disabled || jokersUsed.half}
        >
          <Text style={[styles.halfText, jokersUsed.half && styles.halfTextUsed]}>50:50</Text>
        </TouchableOpacity>

        {/* Change Question Joker */}
        <TouchableOpacity 
          style={[styles.jokerButton, jokersUsed.change && styles.jokerUsed]}
          onPress={onUseChange}
          disabled={disabled || jokersUsed.change}
        >
          <FontAwesome 
            name="refresh" 
            size={16} 
            color={jokersUsed.change ? 'rgba(59, 130, 246, 0.2)' : '#60a5fa'} 
          />
        </TouchableOpacity>
      </View>

      {/* Retreat Button */}
      <TouchableOpacity 
        style={styles.retreatBtn}
        onPress={onRetreat}
        disabled={disabled}
      >
        <Text style={styles.retreatText}>{isTr ? 'ÇEKİL' : 'RETREAT'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(18, 25, 62, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    padding: 10,
    borderRadius: 20,
    marginVertical: 12,
  },
  jokersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jokerButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    backgroundColor: 'rgba(13, 17, 43, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jokerUsed: {
    borderColor: 'rgba(239, 68, 68, 0.2)',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  halfText: {
    fontWeight: 'bold',
    fontSize: 10,
    color: '#60a5fa',
  },
  halfTextUsed: {
    color: 'rgba(59, 130, 246, 0.2)',
  },
  retreatBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    borderRadius: 12,
  },
  retreatText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#f87171',
    letterSpacing: 1,
  },
});
