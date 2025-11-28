import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  Image,
  Pressable,
  Animated,
  Dimensions,
} from 'react-native';
import {colors} from '../../assets/colors';
import {setDataAll} from '../../bll/saveReducer';
import {DATA} from '../../assets/dataNeverHaveAver';
import fire from '../../assets/images/yell_fire.png';
import {useFocusEffect} from '@react-navigation/native';

export const HomeScreen = props => {
  const {navigation} = props;
  const dispatch = useDispatch();
  const theme = useSelector(state => state.save.theme);
  const [fadeAnim, setFadeAnim] = useState(new Animated.Value(0));

  let activeColors = colors[theme];

  const onPressStart = () => {
    navigation.navigate('Players');
    // dispatch(setDataAll(DATA));
  };

  useFocusEffect(
    React.useCallback(() => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      }).start();
    }, [fadeAnim]),
  );

  return (
    <SafeAreaView style={styles.containerWrapper}>
      <ScrollView
        style={[
          styles.scrollView,
          {backgroundColor: activeColors.backgroundColor},
        ]}
        contentContainerStyle={styles.contentContainer}>
        <View style={styles.btnWrapper}>
          <Animated.View
            style={{
              marginBottom: 20,
              width: 50,
              height: 50,
              opacity: fadeAnim,
              // opacity: fadeAnim.interpolate({
              //   inputRange: [0, 100],
              //   outputRange: [0, 1],
              // }),
              // transform: [
              //   // {translateY: fadeAnim},
              //   {
              //     rotate: fadeAnim.interpolate({
              //       inputRange: [0, 100],
              //       outputRange: ['0deg', '360deg'],
              //     }),
              //   },
              // ],
            }}>
            <Image source={fire} style={styles.image} />
          </Animated.View>
          <Pressable onPress={onPressStart} style={styles.button}>
            <Text style={[styles.buttonText, {color: activeColors.titleColor}]}>
              НАЧАТЬ
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  btnWrapper: {
    width: Dimensions.get('window').width * 1,
    height: Dimensions.get('window').height * 0.5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  containerWrapper: {
    flex: 1,
  },
  button: {
    color: 'white',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 35,
    fontFamily: 'MontserratAlternates-Regular',
  },
  image: {
    width: 50,
    height: 50,
  },
});
