import React from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import GlassCard from './GlassCard';

export default function MemoryModal({ 
  visible, 
  onClose, 
  historyCount, 
  onClearHistory, 
  lang,
  onLanguageChange,
  isMuted,
  onToggleMute
}) {
  const isTr = lang === 'tr';

  const handleClear = () => {
    Alert.alert(
      isTr ? "Geçmişi Sıfırla" : "Reset History",
      isTr 
        ? "Daha önce çözdüğünüz soruların geçmişi sıfırlanacaktır. Aynı sorularla tekrar karşılaşabilirsiniz. Emin misiniz?" 
        : "The history of previously answered questions will be reset. You might see the same questions again. Are you sure?",
      [
        { text: isTr ? "İptal" : "Cancel", style: "cancel" },
        { 
          text: isTr ? "Evet" : "Yes", 
          onPress: () => {
            onClearHistory();
            if (isTr) {
              Alert.alert("Başarılı", "Soru geçmişi sıfırlandı.");
            } else {
              Alert.alert("Success", "Question history has been reset.");
            }
          } 
        }
      ]
    );
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <GlassCard style={styles.card}>
          <Text style={styles.modalTitle}>
            <FontAwesome name="cog" size={18} color="#fbbf24" />
            {' '}{isTr ? 'Oyun Ayarları' : 'Game Settings'}
          </Text>

          <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
            
            {/* Language Selector */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                🌐 {isTr ? 'Uygulama Dili' : 'App Language'}
              </Text>
              <Text style={styles.description}>
                {isTr 
                  ? "Yarışmanın soru ve arayüz dilini değiştirin."
                  : "Change the question and interface language of the game."}
              </Text>
              <View style={styles.langCapsule}>
                <TouchableOpacity 
                  style={[styles.langBtn, lang === 'tr' && styles.langBtnActive]}
                  onPress={() => onLanguageChange('tr')}
                >
                  <Text style={[styles.langText, lang === 'tr' && styles.langTextActive]}>TR / Türkçe</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.langBtn, lang === 'en' && styles.langBtnActive]}
                  onPress={() => onLanguageChange('en')}
                >
                  <Text style={[styles.langText, lang === 'en' && styles.langTextActive]}>EN / English</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Sound FX Controls */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                🔊 {isTr ? 'Ses & Müzik' : 'Sound & Music'}
              </Text>
              <Text style={styles.description}>
                {isTr 
                  ? "Yarışma müziklerini ve haptik titreşim bildirimlerini açın veya kapatın."
                  : "Toggle premium game show music and haptic vibrations."}
              </Text>
              <TouchableOpacity 
                style={[styles.soundToggleBtn, isMuted ? styles.soundToggleBtnMuted : styles.soundToggleBtnActive]} 
                onPress={onToggleMute}
              >
                <FontAwesome 
                  name={isMuted ? "volume-off" : "volume-up"} 
                  size={14} 
                  color={isMuted ? "#f87171" : "#03040b"} 
                />
                <Text style={[styles.soundToggleText, { color: isMuted ? '#f87171' : '#03040b' }]}>
                  {isMuted 
                    ? (isTr ? 'Sesler: Kapalı' : 'Sounds: Muted') 
                    : (isTr ? 'Sesler: Açık' : 'Sounds: Active')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Question Cache Control */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                📦 {isTr ? 'Soru Geçmişi' : 'Question History'}
              </Text>
              <Text style={styles.description}>
                {isTr 
                  ? "Aynı sorularla tekrar karşılaşmamanız için çözdüğünüz sorular hafızada saklanır."
                  : "Previously answered questions are stored in memory to prevent repetitions in future games."}
              </Text>
              <View style={styles.counterRow}>
                <Text style={styles.counterLabel}>
                  {isTr ? 'Çözülen Soru Sayısı:' : 'Questions Answered:'}
                </Text>
                <Text style={styles.counterValue}>{historyCount}</Text>
              </View>
              <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                <FontAwesome name="trash-o" size={14} color="#f87171" />
                <Text style={styles.clearBtnText}>
                  {isTr ? 'Geçmişi Sıfırla' : 'Reset Question History'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>{isTr ? 'Kapat' : 'Close'}</Text>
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
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '90%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 16,
    textAlign: 'center',
  },
  scrollContent: {
    maxHeight: 460,
  },
  section: {
    backgroundColor: 'rgba(18, 25, 62, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 6,
  },
  description: {
    fontSize: 10,
    color: '#93c5fd',
    lineHeight: 14,
    marginBottom: 10,
  },
  langCapsule: {
    flexDirection: 'row',
    backgroundColor: 'rgba(5, 7, 20, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  langBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  langBtnActive: {
    backgroundColor: '#fbbf24',
  },
  langText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#a1a1aa',
  },
  langTextActive: {
    color: '#03040b',
  },
  soundToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 10,
    paddingVertical: 10,
    borderWidth: 1,
  },
  soundToggleBtnActive: {
    backgroundColor: '#fbbf24',
    borderColor: '#fbbf24',
  },
  soundToggleBtnMuted: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  soundToggleText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  counterLabel: {
    fontSize: 11,
    color: '#bfdbfe',
  },
  counterValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    borderRadius: 10,
    paddingVertical: 8,
  },
  clearBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#f87171',
  },
  closeBtn: {
    width: '100%',
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  closeBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#bfdbfe',
  },
});
