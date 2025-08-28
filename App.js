import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Share,
  StatusBar,
  Modal,
  FlatList,
} from 'react-native';

// --- DATA: Quotes from St. Josemaria Escriva ---
// Pre-populated with themes for filtering
const allQuotes = [
  { id: 1, text: "An hour of study, for a modern apostle, is an hour of prayer.", theme: "Work" },
  { id: 2, text: "Don't let your life be sterile. Be useful. Blaze a trail. Shine forth with the light of your faith and of your love.", theme: "Apostolate" },
  { id: 3, text: "Holiness is not for a privileged few, but for everyone.", theme: "Holiness" },
  { id: 4, text: "To sanctify one's work, to sanctify oneself in one's work, and to sanctify others through one's work.", theme: "Work" },
  { id: 5, text: "Have a soul of a child, and you will be a giant in the spiritual life.", theme: "Spiritual Life" },
  { id: 6, text: "Prayer is the most powerful weapon we have; a key that opens the heart of God.", theme: "Prayer" },
  { id: 7, text: "A little act of charity, a small mortification done for love of God, is worth more than the greatest sacrifices.", theme: "Charity" },
  { id: 8, text: "Do everything for love. Thus there will be no little things: everything will be big.", theme: "Love" },
  { id: 9, text: "Begin with a cheerful decision to say 'yes' to God.", theme: "Faith" },
  { id: 10, text: "The ordinary is the setting for your encounter with Christ.", theme: "Work" },
  { id: 11, text: "Don't say: 'That person gets on my nerves.' Think: 'That person sanctifies me.'", theme: "Charity" },
  { id: 12, text: "With God's favor, you can be a saint in the middle of the world.", theme: "Holiness" },
  { id: 13, text: "You must be a 'man of God,' a man of interior life, a man of prayer and of sacrifice.", theme: "Prayer" },
  { id: 14, text: "True friendship also means making a heartfelt effort to understand our friends' convictions.", theme: "Friendship" },
  { id: 15, text: "Your daily encounters with Christ are in the things of every day.", theme: "Spiritual Life" },
  { id: 16, text: "Work is a witness to the worth of the human creature; it is a way of developing one's personality; it is a bond of union with others.", theme: "Work" },
  { id: 17, text: "To be faithful is to be brave, to have a big heart.", theme: "Faith" },
];

// --- DATA: Color Palettes ---
const colorPalettes = {
  sereneBlue: {
    name: 'Serene Blue',
    background: '#F0F8FF', // AliceBlue
    text: '#2c3e50', // Dark Slate Gray
    subtleText: '#7f8c8d', // Grayish
    button: '#3498db', // Peter River Blue
    buttonText: '#FFFFFF',
    statusBar: 'dark-content',
  },
  classicIvory: {
    name: 'Classic Ivory',
    background: '#FFFFF0', // Ivory
    text: '#5D4037', // Dark Brown
    subtleText: '#A1887F', // Light Brown
    button: '#8D6E63', // Brownish
    buttonText: '#FFFFFF',
    statusBar: 'dark-content',
  },
  midnight: {
    name: 'Midnight',
    background: '#2c3e50', // Dark Slate Gray
    text: '#ecf0f1', // Light Gray
    subtleText: '#bdc3c7', // Lighter Gray
    button: '#3498db', // Peter River Blue
    buttonText: '#FFFFFF',
    statusBar: 'light-content',
  },
};

const App = () => {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('All');
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const [colorModalVisible, setColorModalVisible] = useState(false);
  const [activePalette, setActivePalette] = useState(colorPalettes.sereneBlue);

  const getThemes = () => {
    const themes = allQuotes.map(q => q.theme);
    return ['All', ...new Set(themes)];
  };

  const getNewQuote = (theme = selectedTheme) => {
    const filteredQuotes = theme === 'All'
      ? allQuotes
      : allQuotes.filter(q => q.theme === theme);

    if (filteredQuotes.length === 0) {
      // Fallback in case a theme has no quotes (should not happen with this data)
      setCurrentQuote({ id: 0, text: "No quotes found for this theme." });
      return;
    }
    
    let randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    let newQuote = filteredQuotes[randomIndex];

    // Ensure the new quote is different from the current one if possible
    if (filteredQuotes.length > 1 && currentQuote && newQuote.id === currentQuote.id) {
        getNewQuote(theme); // Recursively try again
    } else {
        setCurrentQuote(newQuote);
    }
  };

  useEffect(() => {
    getNewQuote(); // Load initial quote on mount
  }, []);

  const handleShare = async () => {
    if (!currentQuote) return;
    try {
      await Share.share({
        message: `"${currentQuote.text}"\n\n- St. Josemaria Escriva`,
      });
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
    getNewQuote(theme);
    setThemeModalVisible(false);
  };
  
  const handleColorSelect = (palette) => {
    setActivePalette(palette);
    setColorModalVisible(false);
  }

  // Generate dynamic styles based on the active color palette
  const styles = getDynamicStyles(activePalette);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={activePalette.statusBar} />
      
      {/* --- Quote Display --- */}
      <View style={styles.quoteContainer}>
        {currentQuote ? (
          <>
            <Text style={styles.quoteText}>“{currentQuote.text}”</Text>
            <Text style={styles.authorText}>- St. Josemaria Escriva</Text>
          </>
        ) : (
          <Text style={styles.quoteText}>Loading quote...</Text>
        )}
      </View>

      {/* --- Action Buttons --- */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => setThemeModalVisible(true)} style={styles.iconButton}>
            <Text style={styles.iconText}>Topics</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => getNewQuote()} style={styles.mainButton}>
          <Text style={styles.mainButtonText}>New Quote</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.iconButton}>
           <Text style={styles.iconText}>Share</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => setColorModalVisible(true)} style={styles.colorChangeButton}>
        <Text style={styles.colorChangeText}>Change Theme</Text>
      </TouchableOpacity>


      {/* --- Theme Selection Modal --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={themeModalVisible}
        onRequestClose={() => setThemeModalVisible(false)}
      >
        <View style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Select a Topic</Text>
            <FlatList
              data={getThemes()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => handleThemeSelect(item)}
                >
                  <Text style={styles.modalButtonText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={[styles.modalButton, styles.closeButton]}
              onPress={() => setThemeModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* --- Color Palette Selection Modal --- */}
       <Modal
        animationType="slide"
        transparent={true}
        visible={colorModalVisible}
        onRequestClose={() => setColorModalVisible(false)}
      >
        <View style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Select a Color Palette</Text>
            <FlatList
              data={Object.values(colorPalettes)}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => handleColorSelect(item)}
                >
                  <Text style={styles.modalButtonText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={[styles.modalButton, styles.closeButton]}
              onPress={() => setColorModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

// --- DYNAMIC STYLESHEET ---
// This function creates the stylesheet based on the selected color palette
const getDynamicStyles = (palette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    justifyContent: 'space-between',
  },
  quoteContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  quoteText: {
    fontSize: 26,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontWeight: '400',
    lineHeight: 40,
    textAlign: 'center',
    marginBottom: 20,
    color: palette.text,
  },
  authorText: {
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'right',
    width: '100%',
    color: palette.subtleText,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  mainButton: {
    backgroundColor: palette.button,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  mainButtonText: {
    color: palette.buttonText,
    fontSize: 18,
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 10,
  },
  iconText: {
    fontSize: 16,
    color: palette.button,
    fontWeight: '600'
  },
  colorChangeButton: {
    alignSelf: 'center',
    paddingBottom: 25,
  },
  colorChangeText: {
    color: palette.subtleText,
    fontSize: 14,
  },
  // Modal Styles
  modalCenteredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: palette.background,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: palette.text,
  },
  modalButton: {
    width: 200,
    padding: 12,
    borderRadius: 10,
    backgroundColor: palette.button,
    marginBottom: 10,
  },
  modalButtonText: {
    color: palette.buttonText,
    textAlign: 'center',
    fontSize: 16,
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: palette.subtleText,
  }
});

export default App;
