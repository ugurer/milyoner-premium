import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  SafeAreaView, 
  ScrollView, 
  Vibration, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Reusable Components & Services
import GlassCard from './src/components/GlassCard';
import ProgressIndicator from './src/components/ProgressIndicator';
import JokersPanel from './src/components/JokersPanel';
import AudienceJokerModal from './src/components/AudienceJokerModal';
import PhoneJokerModal from './src/components/PhoneJokerModal';
import MemoryModal from './src/components/MemoryModal';
import GameOverModal from './src/components/GameOverModal';
import VictoryModal from './src/components/VictoryModal';

import { fetchAIQuestion } from './src/services/aiService';
import * as audioService from './src/services/audioService';

const PRIZE_LIST = [
  "500 TL", "1.000 TL", "2.000 TL", "3.000 TL", "5.000 TL", 
  "7.500 TL", "15.000 TL", "30.000 TL", "60.000 TL", "125.000 TL", 
  "250.000 TL", "500.000 TL", "1.000.000 TL", "2.500.000 TL", "5.000.000 TL"
];

// Safety checkpoints (Guaranteed prize index)
// Level 5 (Index 4) -> 5.000 TL
// Level 10 (Index 9) -> 125.000 TL
// Level 15 (Index 14) -> 5.000.000 TL
const getGuaranteedPrize = (levelIndex) => {
  if (levelIndex >= 9) return PRIZE_LIST[9]; // 125.000 TL
  if (levelIndex >= 4) return PRIZE_LIST[4]; // 5.000 TL
  return "0 TL";
};

const i18n = {
  tr: {
    appTitle: "MİLYONER",
    presetTitle: "Popüler Kategoriler",
    customTitle: "Özel Konsept Yarışma",
    customPlaceholder: "Örn: Harry Potter, Dünya Tarihi, Futbol...",
    customTip: "* Yarışmadaki tüm sorular seçtiğiniz bu kavrama özel olarak derlenir.",
    historyLabel: "📦 Soru Geçmişi:",
    startBtn: "YARIŞMAYI BAŞLAT",
    statusLoading: "Soru hazırlanıyor, lütfen bekleyin...",
    statusDefault: "Lütfen bir seçenek işaretleyin.",
    correctAnswer: "Doğru cevap!",
    wrongAnswer: "Maalesef yanlış.",
    checkpointPassed: "Mükemmel, baraj noktası geçildi!",
    level: "Soru",
    presetCulture: "🌍 Genel Kültür",
    presetHistory: "🏛️ Tarih & Mitoloji",
    presetScience: "🚀 Bilim & Uzay",
    presetCinema: "🎬 Sinema & Sanat",
    gameTitle: "Milyoner Premium",
    alertTitle: "Emin misiniz?",
    confirmExit: "Yarışma ilerlemeniz sıfırlanacaktır. Ana menüye dönmek istiyor musunuz?",
    confirmRetreat: "Kazanılan mevcut garanti ödülünüz: {prize}. Çekilmek istediğinize emin misiniz?",
    yes: "Evet",
    no: "Hayır",
    fallbackBanner: "⚠️ Bağlantı sorunu! Çevrimdışı mod aktif.",
    errorDetail: "Detay"
  },
  en: {
    appTitle: "MILLIONAIRE",
    presetTitle: "Popular Categories",
    customTitle: "Custom Quiz Concept",
    customPlaceholder: "e.g., Harry Potter, World History, Football...",
    customTip: "* All questions will be dynamically curated based on this special concept.",
    historyLabel: "📦 Question History:",
    startBtn: "START THE GAME",
    statusLoading: "Preparing the question, please wait...",
    statusDefault: "Please choose your answer.",
    correctAnswer: "Correct answer!",
    wrongAnswer: "Incorrect answer.",
    checkpointPassed: "Excellent, safety net reached!",
    level: "Question",
    presetCulture: "🌍 General Culture",
    presetHistory: "🏛️ History & Mythology",
    presetScience: "🚀 Science & Space",
    presetCinema: "🎬 Cinema & Art",
    gameTitle: "Millionaire Premium",
    alertTitle: "Are you sure?",
    confirmExit: "Your current game progress will be reset. Do you want to return to the main menu?",
    confirmRetreat: "Your current guaranteed prize is: {prize}. Are you sure you want to retreat?",
    yes: "Yes",
    no: "No",
    fallbackBanner: "⚠️ Connection issue! Offline mode active.",
    errorDetail: "Detail"
  }
};

export default function App() {
  // Global & Localization State
  const [lang, setLang] = useState('tr');
  const isTr = lang === 'tr';
  const [isMuted, setIsMuted] = useState(false);
  const [questionHistory, setQuestionHistory] = useState([]);

  // Connection & Serverless States
  const [backendMode, setBackendMode] = useState('remote');
  const [backendUrl, setBackendUrl] = useState('https://milyoner-ai-api.milyoner-ai-api.workers.dev');
  const [showFallbackBanner, setShowFallbackBanner] = useState(false);

  // App Navigation Flow
  const [screen, setScreen] = useState('setup'); // setup, game

  // Setup Custom Concept Screen State
  const [selectedConcept, setSelectedConcept] = useState("Klasik Genel Kültür");
  const [customConcept, setCustomConcept] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Gameplay State
  const [currentLevel, setCurrentLevel] = useState(0);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [eliminatedIndices, setEliminatedIndices] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [jokersUsed, setJokersUsed] = useState({ audience: false, phone: false, half: false, change: false });

  // Modals Visibility
  const [showAudienceModal, setShowAudienceModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showMemoryModal, setShowMemoryModal] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [endGamePrize, setEndGamePrize] = useState("0 TL");

  // Load Settings and History on Mount
  useEffect(() => {
    async function loadData() {
      try {
        const storedLang = await AsyncStorage.getItem('lang');
        if (storedLang) setLang(storedLang);

        const storedMute = await AsyncStorage.getItem('muted');
        if (storedMute) {
          const parsed = JSON.parse(storedMute);
          setIsMuted(parsed);
          audioService.setMuteStatus(parsed);
        }

        const storedHistory = await AsyncStorage.getItem('history');
        if (storedHistory) setQuestionHistory(JSON.parse(storedHistory));

        // Force serverless remote backend mode by default for App Store release
        setBackendMode('remote');
        setBackendUrl('https://milyoner-ai-api.milyoner-ai-api.workers.dev');
      } catch (e) {
        console.warn("Failed to load initial data", e);
      }
    }
    loadData();
  }, []);

  // Sync mute state changes
  const toggleMute = async () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    audioService.setMuteStatus(nextMute);
    await AsyncStorage.setItem('muted', JSON.stringify(nextMute));
  };





  // Clear asked questions history
  const handleClearHistory = async () => {
    setQuestionHistory([]);
    await AsyncStorage.setItem('history', JSON.stringify([]));
  };

  // Game flow triggers
  const getActiveThemeName = () => {
    if (customConcept.trim().length > 0) return customConcept.trim();
    return selectedConcept;
  };

  const startGame = async () => {
    audioService.playSoundCue('select');
    setScreen('game');
    setCurrentLevel(0);
    setJokersUsed({ audience: false, phone: false, half: false, change: false });
    setEliminatedIndices([]);
    setSelectedIndex(null);
    setIsLocked(false);
    setShowFallbackBanner(false);
    audioService.startAmbient();
    await loadQuestion(0, []);
  };

  const loadQuestion = async (levelIndex, currentHist) => {
    setLoadingQuestion(true);
    setSelectedIndex(null);
    setIsLocked(false);
    setEliminatedIndices([]);
    setStatusMessage(i18n[lang].statusDefault);
    audioService.startHeartbeat(levelIndex);

    const theme = getActiveThemeName();
    const histList = currentHist || questionHistory;

    try {
      const q = await fetchAIQuestion(theme, levelIndex + 1, lang, histList, "", backendMode, backendUrl);
      setCurrentQuestion(q);
      
      // If the question returned is fallback (offline preset/procedural), and we are NOT in offline mode, show alert banner
      if (q.isFallback && backendMode !== 'offline') {
        setShowFallbackBanner(true);
      } else {
        setShowFallbackBanner(false);
      }

      // Add asked question to history
      const updatedHistory = [...histList, q.question];
      setQuestionHistory(updatedHistory);
      await AsyncStorage.setItem('history', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error(err);
      setStatusMessage("Error fetching question");
      setShowFallbackBanner(backendMode !== 'offline');
    } finally {
      setLoadingQuestion(false);
    }
  };

  const handleSelectOption = (index) => {
    if (isLocked || loadingQuestion) return;
    
    // Tactile ticks
    Vibration.vibrate(50);
    audioService.playSoundCue('select');

    setSelectedIndex(index);
    setIsLocked(true);

    // Dynamic tension wait - 2 seconds
    setTimeout(() => {
      validateAnswer(index);
    }, 2000);
  };

  const validateAnswer = (index) => {
    const correctIdx = currentQuestion.answerIndex;
    const isCorrect = index === correctIdx;

    if (isCorrect) {
      Vibration.vibrate([0, 100, 80, 100]); // double tap success vibration
      audioService.playSoundCue('correct');
      
      const isLastLevel = currentLevel === 14;

      if (isLastLevel) {
        // Complete Victory!
        audioService.stopHeartbeat();
        audioService.stopAmbient();
        setEndGamePrize("5.000.000 TL");
        setShowVictoryModal(true);
      } else {
        const isCheckpoint = currentLevel === 4 || currentLevel === 9;
        if (isCheckpoint) {
          setStatusMessage(i18n[lang].checkpointPassed);
          audioService.playSoundCue('checkpoint');
        } else {
          setStatusMessage(i18n[lang].correctAnswer);
        }

        // Wait another 1.5 seconds before moving to next question
        setTimeout(() => {
          const nextLvl = currentLevel + 1;
          setCurrentLevel(nextLvl);
          loadQuestion(nextLvl, questionHistory);
        }, 1500);
      }
    } else {
      // Wrong Answer!
      Vibration.vibrate(400); // long disappointment vibration
      audioService.playSoundCue('wrong');
      audioService.stopHeartbeat();
      audioService.stopAmbient();
      
      // Calculate guaranteed cash prize
      const guaranteed = getGuaranteedPrize(currentLevel);
      setEndGamePrize(guaranteed);
      setStatusMessage(i18n[lang].wrongAnswer);

      setTimeout(() => {
        setShowGameOverModal(true);
      }, 1500);
    }
  };

  // Jokers Activation
  const useAudienceJoker = () => {
    audioService.playSoundCue('select');
    setJokersUsed(prev => ({ ...prev, audience: true }));
    setShowAudienceModal(true);
  };

  const usePhoneJoker = () => {
    audioService.playSoundCue('select');
    setJokersUsed(prev => ({ ...prev, phone: true }));
    setShowPhoneModal(true);
  };

  const useHalfJoker = () => {
    audioService.playSoundCue('select');
    Vibration.vibrate([0, 80, 50, 80]);
    setJokersUsed(prev => ({ ...prev, half: true }));
    
    // Eliminate 2 wrong answers
    const correctIdx = currentQuestion.answerIndex;
    const wrongIndices = [0, 1, 2, 3].filter(idx => idx !== correctIdx);
    
    // Randomly select 2 wrong options to eliminate
    const scrambled = wrongIndices.sort(() => 0.5 - Math.random());
    const eliminated = [scrambled[0], scrambled[1]];
    setEliminatedIndices(eliminated);
  };

  const useChangeJoker = async () => {
    audioService.playSoundCue('select');
    setJokersUsed(prev => ({ ...prev, change: true }));
    await loadQuestion(currentLevel, questionHistory);
  };

  // Retreat Option
  const confirmRetreat = () => {
    const currentPrize = currentLevel === 0 ? "0 TL" : PRIZE_LIST[currentLevel - 1];
    Alert.alert(
      i18n[lang].alertTitle,
      i18n[lang].confirmRetreat.replace("{prize}", currentPrize),
      [
        { text: i18n[lang].no, style: "cancel" },
        { 
          text: i18n[lang].yes, 
          onPress: () => {
            audioService.playSoundCue('select');
            audioService.stopHeartbeat();
            audioService.stopAmbient();
            setEndGamePrize(currentPrize);
            setShowGameOverModal(true);
          } 
        }
      ]
    );
  };

  const confirmResetToMenu = () => {
    Alert.alert(
      i18n[lang].alertTitle,
      i18n[lang].confirmExit,
      [
        { text: i18n[lang].no, style: "cancel" },
        { 
          text: i18n[lang].yes, 
          onPress: () => {
            audioService.playSoundCue('select');
            audioService.stopHeartbeat();
            audioService.stopAmbient();
            setScreen('setup');
          } 
        }
      ]
    );
  };

  const handleLanguageChange = async (targetLang) => {
    setLang(targetLang);
    await AsyncStorage.setItem('lang', targetLang);
  };

  return (
    <SafeAreaView style={styles.outerContainer}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0e122b', '#040714', '#020308']}
        locations={[0, 0.6, 1]}
        style={styles.backgroundGradient}
      >
        {/* Decorative Grid overlays */}
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.12)', 'rgba(59, 130, 246, 0)']}
          style={styles.topLightDot}
        />

        {/* SETUP SCREEN */}
        {screen === 'setup' && (
          <ScrollView 
            style={styles.setupScrollView}
            contentContainerStyle={styles.setupScrollContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.setupHeader}>
              <View style={styles.logoBadge}>
                <FontAwesome name="trophy" size={32} color="#03040b" />
              </View>

              <Text style={styles.appTitleText}>{i18n[lang].appTitle}</Text>
            </View>

            <GlassCard style={styles.setupMainCard}>
              {/* Control Panel (Language, Audio, Memory slider) */}
              <View style={styles.controlPanelRow}>
                <View style={styles.langCapsule}>
                  <TouchableOpacity 
                    style={[styles.langBtn, lang === 'tr' && styles.langBtnActive]}
                    onPress={() => handleLanguageChange('tr')}
                  >
                    <Text style={styles.langText}>TR</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.langBtn, lang === 'en' && styles.langBtnActive]}
                    onPress={() => handleLanguageChange('en')}
                  >
                    <Text style={styles.langText}>EN</Text>
                  </TouchableOpacity>
                </View>

                {/* Mute Button */}
                <TouchableOpacity style={styles.controlIconBtn} onPress={toggleMute}>
                  <FontAwesome 
                    name={isMuted ? "volume-off" : "volume-up"} 
                    size={14} 
                    color={isMuted ? "#ef4444" : "#a1a1aa"} 
                  />
                  <View style={[styles.statusDot, { backgroundColor: isMuted ? '#ef4444' : '#10b981' }]} />
                </TouchableOpacity>

                {/* Config Modal button */}
                <TouchableOpacity style={styles.controlIconBtn} onPress={() => setShowMemoryModal(true)}>
                  <FontAwesome name="sliders" size={14} color="#a1a1aa" />
                </TouchableOpacity>
              </View>

              <View style={styles.cardSeparator} />

              {/* Popular Categories Card */}
              <View style={styles.categoriesSection}>
                <Text style={styles.sectionLabel}>{i18n[lang].presetTitle}</Text>
                <View style={styles.gridContainer}>
                  {[
                    { key: 'Klasik Genel Kültür', label: i18n[lang].presetCulture },
                    { key: 'Tarih ve Mitoloji', label: i18n[lang].presetHistory },
                    { key: 'Bilim, Uzay ve Teknoloji', label: i18n[lang].presetScience },
                    { key: 'Yeşilçam ve Dünya Sineması', label: i18n[lang].presetCinema }
                  ].map((item) => {
                    const isChosen = selectedConcept === item.key && customConcept.trim() === "";
                    return (
                      <TouchableOpacity
                        key={item.key}
                        style={[styles.categoryBtn, isChosen && styles.categoryBtnActive]}
                        onPress={() => {
                          setCustomConcept("");
                          setSelectedConcept(item.key);
                          audioService.playSoundCue('select');
                        }}
                      >
                        <Text style={[styles.categoryBtnText, isChosen && styles.categoryBtnTextActive]}>
                          {item.label}
                        </Text>
                        {isChosen && <FontAwesome name="check-circle" size={12} color="#fbbf24" />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.cardSeparator} />

              {/* Custom Concept Input */}
              <View style={styles.customSection}>
                <Text style={styles.sectionLabel}>{i18n[lang].customTitle}</Text>
                <TextInput
                  style={[
                    styles.conceptInput,
                    isInputFocused && styles.conceptInputFocused
                  ]}
                  placeholder={i18n[lang].customPlaceholder}
                  placeholderTextColor="rgba(255, 255, 255, 0.25)"
                  value={customConcept}
                  onChangeText={setCustomConcept}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                />
                <Text style={styles.tipText}>{i18n[lang].customTip}</Text>
              </View>

              <View style={styles.cardSeparator} />

              {/* Memory stats badge */}
              <View style={styles.memoryStatusCard}>
                <Text style={styles.memoryStatusLabel}>{i18n[lang].historyLabel}</Text>
                <Text style={styles.memoryStatusValue}>{questionHistory.length} {isTr ? 'Soru' : 'Questions'}</Text>
              </View>
            </GlassCard>

            {/* Start Button */}
            <TouchableOpacity style={styles.startActionBtnContainer} onPress={startGame}>
              <LinearGradient
                colors={['#fbbf24', '#f59e0b', '#d97706']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.startActionBtn}
              >
                <Text style={styles.startBtnText}>{i18n[lang].startBtn}</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Setup Footer */}
            <View style={styles.setupFooter}>
              <Text style={styles.setupFooterText}>Milyoner Premium v2.5</Text>
            </View>
          </ScrollView>
        )}

        {/* GAME BOARD SCREEN */}
        {screen === 'game' && (
          <View style={styles.gameContainer}>
            {/* Header top bar */}
            <View style={styles.gameHeaderRow}>
              <TouchableOpacity onPress={confirmResetToMenu}>
                <FontAwesome name="chevron-left" size={16} color="#a1a1aa" />
              </TouchableOpacity>

              <View style={styles.badgeTheme}>
                <Text style={styles.badgeThemeText} numberOfLines={1}>
                  {getActiveThemeName()}
                </Text>
              </View>

              <View style={styles.langHeaderCapsule}>
                <TouchableOpacity 
                  style={[styles.langHeaderBtn, lang === 'tr' && styles.langHeaderBtnActive]}
                  onPress={() => handleLanguageChange('tr')}
                >
                  <Text style={styles.langHeaderText}>TR</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.langHeaderBtn, lang === 'en' && styles.langHeaderBtnActive]}
                  onPress={() => handleLanguageChange('en')}
                >
                  <Text style={styles.langHeaderText}>EN</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.prizeCapsule}>
                <Text style={styles.prizeText}>
                  {currentLevel === 0 ? "0 TL" : PRIZE_LIST[currentLevel - 1]}
                </Text>
              </View>
            </View>

            {/* 15 steps bar */}
            <ProgressIndicator currentLevel={currentLevel} />

            {/* Lifelines Panel */}
            <JokersPanel 
              jokersUsed={jokersUsed}
              onUseAudience={useAudienceJoker}
              onUsePhone={usePhoneJoker}
              onUseHalf={useHalfJoker}
              onUseChange={useChangeJoker}
              onRetreat={confirmRetreat}
              lang={lang}
              disabled={isLocked || loadingQuestion}
            />

            {/* Question display */}
            <View style={styles.questionCard}>
              <View style={styles.leftCornerLight} />
              <View style={styles.rightCornerLight} />

              {loadingQuestion ? (
                <View style={styles.spinnerContainer}>
                  <ActivityIndicator size="large" color="#fbbf24" />
                  <Text style={styles.spinnerText}>{isTr ? 'Hazırlanıyor...' : 'Loading...'}</Text>
                </View>
              ) : (
                currentQuestion && (
                  <Text style={styles.questionText}>{currentQuestion.question}</Text>
                )
              )}
            </View>

            {/* Answers options */}
            <View style={styles.answersContainer}>
              {['A', 'B', 'C', 'D'].map((letter, index) => {
                const isEliminated = eliminatedIndices.includes(index);
                if (isEliminated) {
                  return <View key={letter} style={[styles.optionCard, styles.optionEliminated]} />;
                }

                const isSelected = selectedIndex === index;
                const isCorrect = currentQuestion && currentQuestion.answerIndex === index;
                
                let optionColors = ['rgba(18, 25, 62, 0.45)', 'rgba(10, 14, 40, 0.45)'];
                let borderColor = 'rgba(59, 130, 246, 0.15)';
                let labelColor = '#fbbf24';
                let valColor = '#e2e8f0';
                let isBold = false;

                if (isSelected) {
                  if (isLocked && statusMessage === i18n[lang].correctAnswer) {
                    optionColors = ['#059669', '#047857']; // Emerald Green
                    borderColor = '#10b981';
                    labelColor = '#fff';
                    valColor = '#fff';
                    isBold = true;
                  } else if (isLocked && statusMessage === i18n[lang].wrongAnswer) {
                    optionColors = ['#dc2626', '#b91c1c']; // Red
                    borderColor = '#ef4444';
                    labelColor = '#fff';
                    valColor = '#fff';
                    isBold = true;
                  } else {
                    optionColors = ['#d97706', '#b45309']; // Gold
                    borderColor = '#fbbf24';
                    labelColor = '#fff';
                    valColor = '#fff';
                    isBold = true;
                  }
                } else if (isLocked && isCorrect && (statusMessage === i18n[lang].wrongAnswer)) {
                  optionColors = ['#059669', '#047857']; // Emerald Green Reveal
                  borderColor = '#10b981';
                  labelColor = '#fff';
                  valColor = '#fff';
                  isBold = true;
                }

                return (
                  <TouchableOpacity
                    key={letter}
                    style={[styles.optionContainerBtn, { borderColor }]}
                    disabled={isLocked || loadingQuestion}
                    onPress={() => handleSelectOption(index)}
                  >
                    <LinearGradient
                      colors={optionColors}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.optionGradient}
                    >
                      <Text style={[styles.optionLabel, { color: labelColor }]}>{letter}</Text>
                      <View style={styles.optionSeparator} />
                      <Text style={[styles.optionVal, { color: valColor, fontWeight: isBold ? 'bold' : '500' }]}>
                        {currentQuestion ? currentQuestion.options[index] : "..."}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Fallback status banner */}
            {showFallbackBanner && (
              <View style={styles.fallbackBannerContainer}>
                <FontAwesome name="exclamation-triangle" size={12} color="#fbbf24" style={{ marginRight: 6 }} />
                <Text style={styles.fallbackBannerText}>{i18n[lang].fallbackBanner}</Text>
              </View>
            )}

            {/* Bottom status indicator */}
            <View style={styles.statusFooter}>
              <Text style={styles.statusText}>{statusMessage}</Text>
              <Text style={styles.footerVersion}>Milyoner Premium v2.5</Text>
            </View>
          </View>
        )}

        {/* MODALS */}
        <AudienceJokerModal
          visible={showAudienceModal}
          onClose={() => setShowAudienceModal(false)}
          correctIndex={currentQuestion?.answerIndex || 0}
          eliminatedIndices={eliminatedIndices}
          lang={lang}
        />

        <PhoneJokerModal
          visible={showPhoneModal}
          onClose={() => setShowPhoneModal(false)}
          questionText={currentQuestion?.question || ""}
          options={currentQuestion?.options || []}
          correctIndex={currentQuestion?.answerIndex || 0}
          eliminatedIndices={eliminatedIndices}
          category={getActiveThemeName()}
          lang={lang}
        />

        <MemoryModal
          visible={showMemoryModal}
          onClose={() => setShowMemoryModal(false)}
          historyCount={questionHistory.length}
          onClearHistory={handleClearHistory}
          lang={lang}
          onLanguageChange={handleLanguageChange}
          isMuted={isMuted}
          onToggleMute={toggleMute}
        />

        <GameOverModal
          visible={showGameOverModal}
          prize={endGamePrize}
          onRestart={startGame}
          onMainMenu={() => {
            setShowGameOverModal(false);
            setScreen('setup');
          }}
          lang={lang}
        />

        <VictoryModal
          visible={showVictoryModal}
          onRestart={startGame}
          onMainMenu={() => {
            setShowVictoryModal(false);
            setScreen('setup');
          }}
          lang={lang}
        />

      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#03040b',
  },
  backgroundGradient: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  topLightDot: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  
  // SETUP SCREEN STYLES
  setupScrollView: {
    flex: 1,
    width: '100%',
  },
  setupScrollContainer: {
    paddingVertical: 36,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 24,
    flexGrow: 1,
    justifyContent: 'center',
  },
  setupHeader: {
    alignItems: 'center',
    width: '100%',
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 10,
    marginBottom: 16,
  },
  controlPanelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  langCapsule: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 99,
    padding: 3,
  },
  langBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  langBtnActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
  },
  langText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fff',
  },
  controlIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1,
    borderColor: '#03040b',
  },

  appTitleText: {
    fontSize: 34,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 4,
    textShadowColor: 'rgba(251, 191, 36, 0.6)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 12,
  },
  categoriesSection: {
    width: '100%',
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#3b82f6',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '48%',
    flexGrow: 1,
    backgroundColor: 'rgba(18, 25, 62, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 12,
    padding: 12,
  },
  categoryBtnActive: {
    borderColor: '#fbbf24',
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  categoryBtnText: {
    fontSize: 10.5,
    color: '#bfdbfe',
    fontWeight: '500',
  },
  categoryBtnTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  customSection: {
    width: '100%',
  },
  conceptInput: {
    height: 48,
    backgroundColor: 'rgba(5, 7, 20, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 16,
    paddingHorizontal: 16,
    color: '#fff',
    fontSize: 13,
  },
  conceptInputFocused: {
    borderColor: '#fbbf24',
    backgroundColor: 'rgba(251, 191, 36, 0.05)',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  tipText: {
    fontSize: 8.5,
    color: '#93c5fd',
    marginTop: 4,
    fontStyle: 'italic',
  },
  memoryStatusCard: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 16,
    padding: 12,
  },
  memoryStatusLabel: {
    fontSize: 10.5,
    color: '#bfdbfe',
  },
  memoryStatusValue: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  setupMainCard: {
    width: '100%',
    padding: 20,
    gap: 16,
  },
  cardSeparator: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    width: '100%',
  },
  startActionBtnContainer: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    marginTop: 10,
  },
  startActionBtn: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtnText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#03040b',
    letterSpacing: 2,
  },
  setupFooter: {
    marginTop: 10,
    alignItems: 'center',
    opacity: 0.4,
  },
  setupFooterText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#93c5fd',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  // GAME BOARD SCREEN STYLES
  gameContainer: {
    flex: 1,
    paddingTop: 16,
    justifyContent: 'space-between',
    paddingBottom: 8,
  },
  gameHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  badgeTheme: {
    flex: 1,
    maxWidth: 110,
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.25)',
    borderRadius: 99,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  badgeThemeText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#fbbf24',
    textTransform: 'uppercase',
  },
  langHeaderCapsule: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 8,
    padding: 2,
  },
  langHeaderBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  langHeaderBtnActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
  },
  langHeaderText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#fff',
  },
  prizeCapsule: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    borderRadius: 99,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  prizeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#34d399',
    fontFamily: 'monospace',
  },
  questionCard: {
    height: 150,
    backgroundColor: '#050714',
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.35)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  leftCornerLight: {
    position: 'absolute',
    top: 6,
    left: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(59, 130, 246, 0.4)',
  },
  rightCornerLight: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(59, 130, 246, 0.4)',
  },
  spinnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  spinnerText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fbbf24',
    letterSpacing: 2,
  },
  questionText: {
    color: '#f8fafc',
    fontSize: 13.5,
    fontWeight: 'bold',
    lineHeight: 20,
    textAlign: 'center',
  },
  answersContainer: {
    gap: 8,
    marginVertical: 10,
  },
  optionContainerBtn: {
    height: 48,
    borderWidth: 1.2,
    borderRadius: 16,
    overflow: 'hidden',
  },
  optionGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  optionCard: {
    height: 48,
  },
  optionEliminated: {
    opacity: 0,
  },
  optionLabel: {
    width: 20,
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  optionSeparator: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginHorizontal: 10,
  },
  optionVal: {
    flex: 1,
    fontSize: 12,
  },
  statusFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(18, 25, 62, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  statusText: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#93c5fd',
  },
  footerVersion: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  fallbackBannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.45)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  fallbackBannerText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fbbf24',
    textAlign: 'center',
  },
});
