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

export const Info = props => {
  const {warningVisible, setWarningVisible, navigation} = props;
  const dispatch = useDispatch();
  const onPressAdd = () => {
    dispatch(setWarningVisible(false));
    navigation.navigate('Edit');
  };
  const onPressCancel = () => {
    dispatch(setWarningVisible(false));
    navigation.navigate('Mode');
  };
  return (
    <Modal visible={warningVisible} transparent={true}>
      <View style={styles.centeredView}>
        <View style={styles.сard}>
          <Text style={styles.buttonText}>Внимание</Text>
          <Text style={styles.text}>
            Похоже, что вы еще не добавили ни одного вопроса
          </Text>
          <Pressable onPress={onPressAdd} style={styles.button}>
            <Text style={styles.buttonText}>ДОБАВИТЬ</Text>
          </Pressable>
          <Pressable onPress={onPressCancel} style={styles.button}>
            <Text style={styles.buttonText}>ОТМЕНА</Text>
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
