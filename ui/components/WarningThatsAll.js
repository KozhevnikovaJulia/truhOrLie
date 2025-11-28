import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  StyleSheet,
  View,
  Dimensions,
  Modal,
  Text,
  Pressable,
} from 'react-native';
import {setDataAll, setcustomData} from '../../bll/saveReducer';

export const WarningThatsAll = props => {
  const {warningVisible, setWarningVisible, navigation} = props;
  const dataAll = useSelector(state => state.save.dataAll);
  const mode = useSelector(state => state.app.mode);
  const customData = useSelector(state => state.save.customData);

  const dispatch = useDispatch();
  const onPressYes = () => {
    const updateDataAll = dataAll.map(item => {
      return {
        isDone: item.mode === mode.toLowerCase() ? false : item.isDone,
        fact: item.fact,
        mode: item.mode,
        action: item.action,
      };
    });

    dispatch(setDataAll(updateDataAll));

    const updateCustomData = customData.map(item => {
      return {
        isDone: item.mode === 'CUSTOM' ? false : item.isDone,
        fact: item.fact,
        mode: item.mode,
        action: item.action,
      };
    });
    dispatch(setcustomData(updateCustomData));
    setWarningVisible(false);
  };
  const onPressNo = () => {
    setWarningVisible(false);
    navigation.navigate('Mode');
  };
  return (
    <Modal visible={warningVisible} transparent={true}>
      <View style={styles.centeredView}>
        <View style={styles.сard}>
          <Text style={styles.text}>
            Вопросы в этой категории закончились( Хотите начать заново?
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
