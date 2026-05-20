import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import GlassCard from './GlassCard';

export default function PhoneJokerModal({ 
  visible, 
  onClose, 
  questionText, 
  options, 
  correctIndex, 
  eliminatedIndices, 
  category, 
  lang 
}) {
  const isTr = lang === 'tr';
  const [selectedContact, setSelectedContact] = useState(null);
  const [callingState, setCallingState] = useState('idle'); // idle, ringing, talking, finished
  const [advisorMessage, setAdvisorMessage] = useState("");

  const contacts = [
    { 
      name: isTr ? 'Prof. Dr. İlber Ortaylı' : 'Prof. Dr. Ilber Ortayli',
      specialty: isTr ? 'Tarih & Kültür' : 'History & Culture',
      icon: 'book',
      color: '#e5e7eb',
      expertise: ['tarih', 'history', 'mitoloji', 'mythology', 'kültür', 'culture']
    },
    { 
      name: isTr ? 'Uzay Fizikçisi Canan' : 'Space Physicist Canan',
      specialty: isTr ? 'Bilim & Uzay' : 'Science & Space',
      icon: 'flask',
      color: '#a7f3d0',
      expertise: ['bilim', 'science', 'uzay', 'space', 'teknoloji', 'technology']
    },
    { 
      name: isTr ? 'Coğrafya Uzmanı Atlas' : 'Geography Expert Atlas',
      specialty: isTr ? 'Coğrafya & Seyahat' : 'Geography & Travel',
      icon: 'globe',
      color: '#bfdbfe',
      expertise: ['cografya', 'geography', 'seyahat', 'travel', 'dunya', 'world']
    },
    { 
      name: isTr ? 'Gündem Takipçisi Ezgi' : 'Pop Culture Analyst Ezgi',
      specialty: isTr ? 'Popüler Kültür & Sinema' : 'Pop Culture & Cinema',
      icon: 'film',
      color: '#fbcfe8',
      expertise: ['sinema', 'cinema', 'sanat', 'art', 'kültür', 'culture']
    }
  ];

  useEffect(() => {
    if (!visible) {
      setSelectedContact(null);
      setCallingState('idle');
      setAdvisorMessage("");
    }
  }, [visible]);

  const handleCall = (contact) => {
    setSelectedContact(contact);
    setCallingState('ringing');

    // Simulated Ringing for 2 seconds
    setTimeout(() => {
      setCallingState('talking');
      simulateResponse(contact);
    }, 2000);
  };

  const simulateResponse = (contact) => {
    const activeOptions = [0, 1, 2, 3].filter(idx => !eliminatedIndices.includes(idx));
    const letters = ['A', 'B', 'C', 'D'];
    const correctLetter = letters[correctIndex];

    // Determine expertise alignment
    const isExpert = contact.expertise.some(exp => 
      category.toLowerCase().includes(exp)
    );

    let finalLetter = correctLetter;
    let confidence = 0;

    if (isExpert) {
      // 90% sure about the correct answer
      confidence = Math.floor(Math.random() * 11) + 85; // 85% - 95%
      finalLetter = correctLetter;
    } else {
      // Randomly suggest correct or wrong based on a lower rate
      const roll = Math.random();
      if (roll < 0.65) {
        confidence = Math.floor(Math.random() * 20) + 55; // 55% - 75% sure correct
        finalLetter = correctLetter;
      } else {
        // Pick one of the remaining active wrong options if available
        const wrongActiveOptions = activeOptions.filter(idx => idx !== correctIndex);
        if (wrongActiveOptions.length > 0) {
          const chosenWrongIdx = wrongActiveOptions[Math.floor(Math.random() * wrongActiveOptions.length)];
          finalLetter = letters[chosenWrongIdx];
          confidence = Math.floor(Math.random() * 15) + 40; // 40% - 55% sure wrong
        } else {
          finalLetter = correctLetter;
          confidence = 50;
        }
      }
    }

    // Build dialogue response
    let responseText = "";
    if (isTr) {
      if (isExpert) {
        responseText = `Evladım, soruyu dikkatle dinledim. Bu konu benim tam uzmanlık alanım! Hiç şüphesiz cevabın ${finalLetter} şıkkı (${options[letters.indexOf(finalLetter)]}) olduğunu söyleyebilirim. Yaklaşık %${confidence} eminim, başka bir şıkka bakmana hiç gerek yok.`;
      } else if (confidence > 70) {
        responseText = `Selam! Zor bir soruymuş ama hafızam beni yanıltmıyorsa cevabın ${finalLetter} şıkkı (${options[letters.indexOf(finalLetter)]}) olması gerekiyor. Yaklaşık %${confidence} eminim, bence bu şıkkı tercih etmelisin.`;
      } else {
        responseText = `Merhaba. İnan tam emin olamadım, oldukça kafa karıştırıcı bir soru. Ama hislerim ve genel bilgim bana ${finalLetter} seçeneğini fısıldıyor. Eminlik düzeyim %${confidence} civarı. Son karar yine senin.`;
      }
    } else {
      if (isExpert) {
        responseText = `Hello! I listened to the question very carefully. This is my exact field of expertise! I can confidently tell you that the answer is ${finalLetter} (${options[letters.indexOf(finalLetter)]}). I am about ${confidence}% sure, you do not need to look at any other option.`;
      } else if (confidence > 70) {
        responseText = `Hey there! Quite a tricky question, but if my memory serves me right, the correct answer should be ${finalLetter} (${options[letters.indexOf(finalLetter)]}). I'm around ${confidence}% confident. I would go with that.`;
      } else {
        responseText = `Hello. I am not completely sure, to be honest. It's a very confusing question. However, my intuition suggests ${finalLetter}. I'd say I am about ${confidence}% confident. The final choice is yours.`;
      }
    }

    // Simulate typing text delay
    let currentText = "";
    let words = responseText.split(" ");
    let wordIndex = 0;

    const interval = setInterval(() => {
      if (wordIndex < words.length) {
        currentText += (wordIndex === 0 ? "" : " ") + words[wordIndex];
        setAdvisorMessage(currentText);
        wordIndex++;
      } else {
        clearInterval(interval);
        setCallingState('finished');
      }
    }, 150);
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={() => callingState === 'finished' && onClose()}
    >
      <View style={styles.overlay}>
        <GlassCard style={styles.card}>
          <Text style={styles.modalTitle}>
            <FontAwesome name="phone" size={18} color="#fbbf24" style={styles.phoneIcon} />
            {' '}{isTr ? 'Telefon Bağlantısı' : 'Phone a Friend'}
          </Text>
          <Text style={styles.modalSubtitle}>
            {callingState === 'idle' 
              ? (isTr ? 'Kimi hattan aramak istersiniz?' : 'Who would you like to call on the line?')
              : (isTr ? 'Bağlantı Kuruluyor...' : 'Establishing connection...')}
          </Text>

          {/* Contact Selectors */}
          {callingState === 'idle' && (
            <View style={styles.contactsGrid}>
              {contacts.map((contact) => (
                <TouchableOpacity
                  key={contact.name}
                  style={styles.contactBtn}
                  onPress={() => handleCall(contact)}
                >
                  <View style={[styles.contactAvatar, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
                    <FontAwesome name={contact.icon} size={14} color="#fbbf24" />
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName} numberOfLines={1}>{contact.name}</Text>
                    <Text style={styles.contactSpecialty}>{contact.specialty}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Ringing State */}
          {callingState === 'ringing' && (
            <View style={styles.ringingWrapper}>
              <FontAwesome name="phone" size={40} color="#fbbf24" style={styles.ringingIcon} />
              <Text style={styles.ringingText}>
                {isTr ? `${selectedContact.name} aranıyor...` : `Calling ${selectedContact.name}...`}
              </Text>
            </View>
          )}

          {/* Dialogue Baloon */}
          {(callingState === 'talking' || callingState === 'finished') && (
            <ScrollView style={styles.dialogContainer} contentContainerStyle={styles.dialogContent}>
              {/* Player Ask bubble */}
              <View style={styles.bubbleRowPlayer}>
                <View style={styles.avatarMiniPlayer}>
                  <Text style={styles.avatarMiniText}>S</Text>
                </View>
                <View style={styles.bubblePlayer}>
                  <Text style={styles.bubbleText}>
                    {isTr 
                      ? `"Alo selam, zor bir sorudayım. Sence hangisi olabilir?"` 
                      : `"Hello! I am stuck on a tough question. Any advice?"`}
                  </Text>
                </View>
              </View>

              {/* Advisor Response bubble */}
              <View style={styles.bubbleRowAdvisor}>
                <View style={styles.bubbleAdvisor}>
                  <Text style={styles.advisorTitleName}>
                    {selectedContact.name} ({isTr ? 'Uzman' : 'Advisor'})
                  </Text>
                  <Text style={styles.bubbleTextAdvisor}>
                    {advisorMessage || (isTr ? 'Bağlanıyor...' : 'Connecting...')}
                  </Text>
                </View>
                <View style={styles.avatarMiniAdvisor}>
                  <FontAwesome name={selectedContact.icon} size={11} color="#03040b" />
                </View>
              </View>
            </ScrollView>
          )}

          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.closeBtn, callingState !== 'finished' && styles.closeBtnDisabled]} 
              disabled={callingState !== 'finished'}
              onPress={onClose}
            >
              <Text style={styles.closeBtnText}>
                {isTr ? 'Yarışmaya Dön' : 'Return to Game'}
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
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.4)',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 4,
    textAlign: 'center',
  },
  phoneIcon: {
    marginRight: 6,
  },
  modalSubtitle: {
    fontSize: 11,
    color: '#93c5fd',
    marginBottom: 16,
    textAlign: 'center',
  },
  contactsGrid: {
    gap: 8,
    width: '100%',
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(18, 25, 62, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    padding: 10,
    borderRadius: 16,
  },
  contactAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  contactSpecialty: {
    fontSize: 9,
    color: '#bfdbfe',
    marginTop: 1,
  },
  ringingWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  ringingIcon: {
    marginBottom: 16,
    transform: [{ scale: 1 }],
  },
  ringingText: {
    color: '#bfdbfe',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dialogContainer: {
    maxHeight: 180,
    width: '100%',
    backgroundColor: 'rgba(5, 7, 20, 0.6)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
    marginBottom: 16,
  },
  dialogContent: {
    gap: 12,
  },
  bubbleRowPlayer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  avatarMiniPlayer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarMiniText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#03040b',
  },
  bubblePlayer: {
    flex: 1,
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    padding: 8,
    borderRadius: 10,
    borderTopLeftRadius: 0,
    maxWidth: '85%',
  },
  bubbleText: {
    fontSize: 11,
    color: '#eff6ff',
    lineHeight: 14,
  },
  bubbleRowAdvisor: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    gap: 8,
  },
  avatarMiniAdvisor: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#60a5fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleAdvisor: {
    flex: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    padding: 8,
    borderRadius: 10,
    borderTopRightRadius: 0,
    maxWidth: '85%',
  },
  advisorTitleName: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 4,
  },
  bubbleTextAdvisor: {
    fontSize: 11,
    color: '#eff6ff',
    lineHeight: 14,
    fontStyle: 'italic',
  },
  footer: {
    width: '100%',
  },
  closeBtn: {
    width: '100%',
    paddingVertical: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnDisabled: {
    opacity: 0.5,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  closeBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#60a5fa',
  },
});
