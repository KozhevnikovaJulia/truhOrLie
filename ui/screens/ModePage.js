import React, {useRef, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
} from 'react-native';
import {ImgButton} from '../components/ImgButton';
import {Info} from '../components/Info';
import AppIntroSlider from 'react-native-app-intro-slider';
import LinearGradient from 'react-native-linear-gradient';
import {setMode} from '../../bll/reducer';
import custom from '../../assets/images/custom.png';
import hard from '../../assets/images/hard.png';
import easy from '../../assets/images/feather.png';
import spacy from '../../assets/images/pepper.png';
import extreme from '../../assets/images/fire.png';
import {colors} from '../../assets/colors';
import emptyCheckbox from '../../assets/images/white_empty_checkbox.png';
import fullCheckbox from '../../assets/images/white_full_checkbox.png';
import blackEmptyCheckbox from '../../assets/images/black_empty_checkbox.png';
import blackFullCheckbox from '../../assets/images/black_full_checkbox.png';
import {setCustomMode, setInfo} from '../../bll/reducer';
import {setDataAll} from '../../bll/saveReducer';
import {useFocusEffect} from '@react-navigation/native';

const renderItem = ({item}) => (
  <LinearGradient
    locations={[0.7, 5.5, 6.6]}
    colors={[item.startBg, item.bg]}
    style={styles.linearGradient}>
    <View style={styles.modePageWrapper}>
      <View style={styles.centerWrapper}>
        <View style={styles.titleWrapper}>
          <Image source={item.image} style={styles.image} />
          <Text style={[styles.title, {color: item.activeColors.titleColor}]}>
            {item.title}
          </Text>
        </View>

        <View style={[styles.discrWrapper, {backgroundColor: item.bg}]}>
          <Text style={styles.text}>{item.text}</Text>
        </View>

        {item.title === 'CUSTOM' && (
          <Pressable onPress={item.onPressEdit} style={styles.button}>
            <Text
              style={[
                styles.buttonText,
                {color: item.activeColors.titleColor},
              ]}>
              РЕДАКТИРОВАТЬ
            </Text>
          </Pressable>
        )}

        <Pressable onPress={item.onPressStart} style={styles.button}>
          <Text
            style={[styles.buttonText, {color: item.activeColors.titleColor}]}>
            НАЧАТЬ
          </Text>
        </Pressable>
      </View>
    </View>
  </LinearGradient>
);

const RenderPagination = ({activeIndex, slider, data}) => {
  const customMode = useSelector(state => state.app.customMode);

  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];
  const dispatch = useDispatch();

  const findCheckView = () => {
    if (theme === 'dark' && customMode) {
      return fullCheckbox;
    } else if (theme === 'dark' && !customMode) {
      return emptyCheckbox;
    } else if (theme === 'light' && customMode) {
      return blackFullCheckbox;
    } else if (theme === 'light' && !customMode) {
      return blackEmptyCheckbox;
    }
  };

  const onPressCustomCheckbox = () => {
    const newCustomMode = !customMode;
    dispatch(setCustomMode(newCustomMode));
  };

  return (
    <View style={styles.paginationContainer}>
      <SafeAreaView>
        <View style={styles.customCheckbox}>
          <Text
            style={[
              styles.buttonText,
              {fontSize: 25},
              {color: activeColors.titleColor},
            ]}>
            включить "Custom"
          </Text>
          <ImgButton
            onPress={onPressCustomCheckbox}
            img={findCheckView()}
            imgWidth={30}
            imgHeight={30}
            wrapImgWidth={70}
            wrapImgHeight={70}
          />
        </View>
        <View style={styles.paginationDots}>
          {data.length > 1 &&
            data.map((_, i) => (
              <Pressable
                key={i}
                style={[
                  styles.dot,
                  i === activeIndex
                    ? {backgroundColor: 'white'}
                    : {backgroundColor: 'rgba(0, 0, 0, 0.2)'},
                ]}
                onPress={() => slider?.goToSlide(i, true)}
              />
            ))}
        </View>
      </SafeAreaView>
    </View>
  );
};

export const ModePage = ({navigation}) => {
  const dispatch = useDispatch();
  const sliderEl = useRef(null);
  const keyExtractor = item => item.title;
  const info = useSelector(state => state.app.info);
  const customData = useSelector(state => state.save.customData);

  const customMode = useSelector(state => state.app.customMode);
  const mode = useSelector(state => state.app.mode);

  const dataAll = useSelector(state => state.save.dataAll);
  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];

  const onIntroCompleted = () => {
    navigation.navigate('Root');
  };
  const onPressStart = () => {
    navigation.navigate('Question');
  };
  const onPressStartCustom = () => {
    customData.length === 0
      ? dispatch(setInfo(true))
      : navigation.navigate('Question');
  };
  const onPressEdit = () => {
    navigation.navigate('Edit');
  };

  const data = [
    {
      title: 'EASY',
      text: 'Легкие и непринужденные вопросы для разогрева',
      bg: '#78fdfa',
      startBg: theme === 'dark' ? '#000000' : '#ffffff',
      image: easy,
      onPressStart: onPressStart,
      onPressEdit: onPressEdit,
      activeColors: activeColors,
    },
    {
      title: 'SPICY',
      text: 'Становится интересней. Более откровенные вопросы, которые помогут узнать друзей еще лучше',
      bg: '#6f9bff',
      startBg: theme === 'dark' ? '#000000' : '#ffffff',
      image: spacy,
      onPressStart: onPressStart,
      onPressEdit: onPressEdit,
      activeColors: activeColors,
    },
    {
      title: 'HARD',
      text: 'Начинается жара. Откровенные вопросыб которые зяставят покраснеть не один раз',
      bg: '#e5a4ff',
      startBg: theme === 'dark' ? '#000000' : '#ffffff',
      image: hard,
      onPressStart: onPressStart,
      onPressEdit: onPressEdit,
      activeColors: activeColors,
    },
    {
      title: 'EXTREME',
      text: 'Самые горячие вопросы, которые позволят узнать самые пошлые секреты твоих друзей',
      bg: '#ff3f83',
      startBg: theme === 'dark' ? '#000000' : '#ffffff',
      image: extreme,
      onPressStart: onPressStart,
      onPressEdit: onPressEdit,
      activeColors: activeColors,
    },
    {
      title: 'CUSTOM',
      text: 'Начните свою собственную игру. Создайте свой набор, добавляйте любые вопросы из любого пакета или же придумывайте новые',
      bg: '#fdf637',
      startBg: theme === 'dark' ? '#000000' : '#ffffff',
      image: custom,
      onPressStart: onPressStartCustom,
      onPressEdit: onPressEdit,
      activeColors: activeColors,
    },
  ];

  // const [fadeAnim2, setFadeAnim2] = useState(new Animated.Value(0));
  // useFocusEffect(
  //   React.useCallback(() => {
  //     Animated.timing(fadeAnim2, {
  //       toValue: 1,
  //       duration: 2000,
  //       useNativeDriver: true,
  //     }).start();
  //   }, [fadeAnim2]),
  // );

  useFocusEffect(
    React.useCallback(() => {
      const dataAllWithCustom = dataAll.concat(customData);
      customMode && dispatch(setDataAll(dataAllWithCustom));
      return () => {};
    }, [customMode, mode]),
  );

  return (
    <View style={{flex: 1, backgroundColor: 'black'}}>
      <Animated.View style={{width: '100%', height: '100%', opacity: 1}}>
        <AppIntroSlider
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          onSlideChange={activeIndex => {
            // setFadeAnim2(new Animated.Value(0));
            dispatch(setMode(data[activeIndex].title));
          }}
          renderPagination={activeIndex => (
            <RenderPagination
              data={data}
              activeIndex={activeIndex}
              slider={sliderEl.current}
              onIntroCompleted={onIntroCompleted}
              navigation={navigation}
            />
          )}
          data={data}
          ref={sliderEl}
        />

        <Info
          warningVisible={info}
          setWarningVisible={setInfo}
          navigation={navigation}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'blue',
  },
  image: {
    width: 50,
    height: 50,
  },
  text: {
    color: 'black',
    fontSize: 25,
    lineHeight: 40,
    fontFamily: 'MontserratAlternates-Regular',
  },
  title: {
    fontSize: 35,
    marginLeft: 5,
    textAlign: 'center',
    fontFamily: 'MontserratAlternates-Regular',
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  paginationDots: {
    height: 16,
    margin: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  button: {
    color: 'white',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 35,
    fontFamily: 'MontserratAlternates-Regular',
  },
  linearGradient: {
    flex: 1,
  },
  discrWrapper: {
    borderRadius: 10,
    marginTop: 50,
    marginBottom: 50,
    padding: 20,
  },
  titleWrapper: {
    display: 'flex',
    flexDirection: 'row',
  },
  modePageWrapper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerWrapper: {
    width: Dimensions.get('window').width * 0.9,
  },
  img: {
    width: 20,
    height: 20,
  },
  customCheckbox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
