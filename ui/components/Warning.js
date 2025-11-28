import React from 'react';
import {useDispatch} from 'react-redux';
import {
  StyleSheet,
  View,
  Dimensions,
  Modal,
  Text,
  Pressable,
} from 'react-native';

export const Warning = props => {
  const {warningVisible, setWarningVisible} = props;
  const dispatch = useDispatch();
  const onPressYes = () => {
    dispatch(setWarningVisible(false));
  };
  const onPressNo = () => {
    dispatch(setWarningVisible(false));
  };
  return (
    <Modal visible={warningVisible} transparent={true}>
      <View style={styles.centeredView}>
        <View style={styles.сard}>
          <Text style={styles.buttonText}>Серьезно?</Text>
          <Text style={styles.text}>
            Хотите добавить этот вопрос в свой набор?
          </Text>
          <Pressable onPress={onPressYes} style={styles.button}>
            <Text style={styles.buttonText}>ДА</Text>
          </Pressable>
          <Pressable onPress={onPressNo} style={styles.button}>
            <Text style={styles.buttonText}>НЕТ</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  сard: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    textAlign: 'center',
    fontFamily: 'MontserratAlternates-Regular',
    backgroundColor: 'black',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.0,
    textShadowRadius: 4.5,
    elevation: 5,
    width: Dimensions.get('window').width * 0.9,
    lineHeight: 20,
    color: '#7d7d7d',
    padding: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 35,
    fontFamily: 'MontserratAlternates-Regular',
  },
  text: {
    color: 'white',
    fontSize: 30,
    fontFamily: 'MontserratAlternates-Regular',
  },
});
