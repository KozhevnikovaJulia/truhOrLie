import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  Pressable,
  Dimensions,
} from 'react-native';
import {Warning} from '../components/Warning';
import {WarningThatsAll} from '../components/WarningThatsAll';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '../../assets/colors';
import {useFocusEffect} from '@react-navigation/native';
import {setWarn} from '../../bll/reducer';
import {setDataAll, setcustomData} from '../../bll/saveReducer';

export const QuestionScreen = ({navigation}) => {
  const [rand, setRand] = useState(null);
  const [butDis, setButDis] = useState(false);
  const mode = useSelector(state => state.app.mode);
  const warn = useSelector(state => state.app.warn);
  const dataAll = useSelector(state => state.save.dataAll);
  const customMode = useSelector(state => state.app.customMode);
  const withAdditionalTask = useSelector(
    state => state.save.withAdditionalTask,
  );

  const dispatch = useDispatch();
  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];

  const [warnAll, setWarnAll] = useState(false);

  const customData = useSelector(state => state.save.customData);

  const findCurrentData = () => {
    if (mode === 'CUSTOM') {
      return customData;
    } else if (customMode) {
      const filteredData = dataAll.filter(
        item =>
          (item.mode === mode.toLowerCase() || item.mode === 'CUSTOM') &&
          item.isDone === false,
      );
      const filteredCustomData = customData.filter(
        item => item.isDone === false,
      );

      const currentDataWithCustom = filteredData.concat(filteredCustomData);
      return currentDataWithCustom;
    } else {
      const filteredData = dataAll.filter(
        item => item.mode === mode.toLowerCase() && item.isDone === false,
      );
      return filteredData;
    }
  };
  const currentdata = findCurrentData();

  const onPressNext = () => {
    const newRand = Math.floor(Math.random() * (currentdata.length - 1));
    setRand(newRand);
    const updateDataAll = dataAll.map(item => {
      return {
        isDone: item.isDone,
        fact: item.fact,
        mode: item.mode,
        action: item.action,
      };
    });
    const updateCustomData = customData.map(item => {
      return {
        isDone: item.isDone,
        fact: item.fact,
        mode: item.mode,
        action: item.action,
      };
    });
    const currentFact = currentdata[rand].fact;
    const currentFactFromCustomData = customData.find(
      it => it.fact === currentFact,
    );

    if (currentFactFromCustomData && customMode) {
      const currentFactArr = customData.map(item => item.fact);
      const currentFactInd = currentFactArr.indexOf(currentFact);

      updateCustomData[currentFactInd].isDone = true;
      dispatch(setcustomData(updateCustomData));

      const allQuestion = updateDataAll
        .concat(updateCustomData)
        .filter(
          item =>
            (item.mode === mode.toLowerCase() || item.mode === 'CUSTOM') &&
            item.isDone === false,
        );

      setButDis;
      allQuestion.length === 0 ? setButDis(true) : setButDis(false);
      allQuestion.length === 0 ? setWarnAll(true) : setWarnAll(false);
    } else {
      const currentFactArr = updateDataAll.map(item => item.fact);
      const currentFactInd = currentFactArr.indexOf(currentFact);

      updateDataAll[currentFactInd].isDone = true;
      dispatch(setDataAll(updateDataAll));

      const allQuestion = updateDataAll.filter(
        item => item.mode === mode.toLowerCase() && item.isDone === false,
      );
      allQuestion.length === 0 ? setButDis(true) : setButDis(false);
      allQuestion.length === 0 ? setWarnAll(true) : setWarnAll(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const newRand = Math.floor(Math.random() * (currentdata.length - 1));
      setRand(newRand);
      return () => {};
    }, []),
  );

  const bgStartColor = theme === 'dark' ? '#000000' : '#ffffff';
  return (
    <SafeAreaView style={styles.containerWrapper}>
      <LinearGradient
        locations={[0.7, 5.5, 6.6]}
        colors={[bgStartColor, colors[mode]]}
        style={styles.linearGradient}>
        <View style={styles.questionScreenWrapper}>
          <ScrollView style={styles.scrollView}>
            {rand !== null && currentdata[rand] && (
              <View style={styles.contentWrapper}>
                <View
                  style={[
                    styles.discrWrapper,
                    {backgroundColor: colors[mode]},
                  ]}>
                  <Text style={styles.text}>Я никогда не...</Text>
                  <Text style={styles.text}>{currentdata[rand].fact}</Text>
                </View>

                <View>
                  <View style={{marginBottom: 20}}>
                    <Text style={[styles.colorText, {color: colors[mode]}]}>
                      ЕСЛИ ДА. НАДО ВЫПИТЬ
                    </Text>
                  </View>
                  {withAdditionalTask && (
                    <Text style={[styles.colorText, {color: colors[mode]}]}>
                      ЕСЛИ НЕТ. ВЫПОЛНЯЙ ЗАДАНИЕ
                    </Text>
                  )}
                  {withAdditionalTask && (
                    <Text
                      style={[
                        styles.taskText,
                        {color: activeColors.titleColor},
                      ]}>
                      {currentdata[rand].action}
                    </Text>
                  )}
                </View>
              </View>
            )}
          </ScrollView>
          <View style={styles.bottomButtonWrapper}>
            <Pressable
              onPress={onPressNext}
              style={styles.button}
              disabled={butDis}>
              <Text
                style={[styles.buttonText, {color: activeColors.titleColor}]}>
                ДАЛЕЕ
              </Text>
            </Pressable>
          </View>
          <Warning warningVisible={warn} setWarningVisible={setWarn} />
          <WarningThatsAll
            warningVisible={warnAll}
            setWarningVisible={setWarnAll}
            navigation={navigation}
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    flex: 1,
  },
  linearGradient: {
    flex: 1,
  },

  questionScreenWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentWrapper: {
    width: Dimensions.get('window').width * 0.9,
  },
  discrWrapper: {
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
    marginBottom: 70,
  },
  text: {
    fontSize: 25,
    lineHeight: 40,
    fontFamily: 'MontserratAlternates-Regular',
    color: 'black',
  },
  button: {
    color: 'white',
  },
  buttonText: {
    // fontWeight: '600',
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
  bottomButtonWrapper: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  title: {
    fontSize: 35,
    marginLeft: 5,
    color: 'white',
    textAlign: 'center',
  },
});
