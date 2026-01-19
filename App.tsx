// Tarvittavat react ja react native kirjastot
import React, {useState} from 'react';
import {Alert, Modal, StyleSheet, Text, Pressable, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

// Pääkomponentti
const App = () => {
  // modalin tila... visible tai not visible
  const [modalVisible, setModalVisible] = useState(false);
  
  return (
    // SafeAreaProvider varmistaa, että sisältö toimii oikein kaikilla laitteilla
    <SafeAreaProvider>
      
      <SafeAreaView style={styles.centeredView}>
        {/* Modalin "pomnnahdusikkuna" */}
        <Modal
          animationType="slide" // Liukuu näytölle alhaalta
          transparent={true} // Läpinäkyvä tausta
          visible={modalVisible} // Näkyykö modal vai ei
          onRequestClose={() => {
            // Kutsutaan kun modal suljetaan 
            Alert.alert('Modal has been closed.');
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.centeredView}>
            {/* Modalin sisältölaatikko */}
            <View style={styles.modalView}>
              <Text style={styles.modalText}>This is Modal</Text>
              {/* Nappi modalin sulkemiseen */}
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.textStyle}>Hide Modal</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
        {/* Nappi modalin avaamiseen */}
        <Pressable
          style={[styles.button, styles.buttonOpen]}
          onPress={() => setModalVisible(true)}>
          <Text style={styles.textStyle}>Show Modal</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};


// yksinkertaiset tyylit
const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  button: {
    borderRadius: 5,
    padding: 10,
  },
  buttonOpen: {
    backgroundColor: '#007AFF',
  },
  buttonClose: {
    backgroundColor: '#007AFF',
  },
  textStyle: {
    color: 'white',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    fontSize: 16,
  },
});

export default App;