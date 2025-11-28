import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  Dimensions,
  SafeAreaView,
  Pressable,
} from 'react-native';
import {EditableSpan} from '../components/EditableSpan';
import {CustomItem} from '../../ui/components/CustomItem';
import {setcustomData} from '../../bll/saveReducer';
import {colors} from '../../assets/colors';

export const EditScreen = props => {
  const dispatch = useDispatch();
  const [currentQuestion, setCurrentQuestion] = useState('');
  const customData = useSelector(state => state.save.customData);
  const dataAll = useSelector(state => state.save.dataAll);
  const allActionsArr = dataAll
    .filter(item => item.mode === 'easy' || item.mode === 'spisy')
    .map(item => item.action);

  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];

  const onChangeValue = (newValue, name) => {
    setCurrentQuestion(newValue);
  };

  const onPressAdd = () => {
    if (currentQuestion.trim() !== '') {
      const newCustomData = customData.map(item => {
        return {
          isDone: item.isDone,
          fact: item.currentQuestion,
          mode: item.mode,
          action: item.action,
        };
      });
      newCustomData.push({
        isDone: false,
        fact: currentQuestion,
        mode: 'CUSTOM',
        action:
          allActionsArr[Math.floor(Math.random() * (allActionsArr.length - 1))],
      });

      dispatch(setcustomData(newCustomData));
      setCurrentQuestion('');
    } else {
      setCurrentQuestion('');
    }
  };

  const currentQuestionsArr = customData.map(item => item.fact);

  return (
    <SafeAreaView
      style={[
        styles.containerWrapper,
        {backgroundColor: activeColors.backgroundColor},
      ]}>
      <View style={styles.editScreenWrapper}>
        <EditableSpan
          value={currentQuestion}
          onChange={onChangeValue}
          name={'currentQuestion'}
        />
        <Pressable onPress={onPressAdd} style={styles.button}>
          <Text style={[styles.buttonText, {color: activeColors.titleColor}]}>
            ДОБАВИТЬ
          </Text>
        </Pressable>

        <ScrollView
          style={[
            styles.scrollView,
            {backgroundColor: activeColors.backgroundColor},
          ]}>
          <View style={styles.contentWrapper}>
            {currentQuestionsArr.map(it => (
              <CustomItem question={it} />
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    flex: 1,
  },
  editScreenWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentWrapper: {
    width: Dimensions.get('window').width * 0.9,
  },

  text: {
    color: 'black',
    fontSize: 25,
    lineHeight: 40,
    fontFamily: 'MontserratAlternates-Regular',
  },
  button: {
    color: 'white',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 25,
    fontFamily: 'MontserratAlternates-Regular',
  },
  colorText: {
    fontSize: 20,
    lineHeight: 40,
  },
  taskText: {
    color: 'white',
    fontSize: 25,
    lineHeight: 40,
    fontFamily: 'MontserratAlternates-Regular',
  },

  title: {
    fontSize: 35,
    marginLeft: 5,
    color: 'white',
    textAlign: 'center',
  },
});
