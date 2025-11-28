import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {ImgButton} from './ui/components/ImgButton';
import {HomeScreen} from './ui/screens/HomeScreen';
import {PlayersScreen} from './ui/screens/PlayersScreen';
import {SettingsScreen} from './ui/screens/SettingsScreen';
import {QuestionScreen} from './ui/screens/QuestionScreen';
import {EditScreen} from './ui/screens/EditScreen';
import {RulesScreen} from './ui/screens/RulesScreen';
import {BuyScreen} from './ui/screens/BuyScreen';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {ModePage} from './ui/screens/ModePage';
import settings from './assets/images/white_settings.png';
import blackSettings from './assets/images/black_settings.png';
import cross from './assets/images/white_cross.png';
import crossBlack from './assets/images/black_cross.png';
import SPICY from './assets/images/blue_add.png';
import EXTREME from './assets/images/pink_add.png';
import EASY from './assets/images/sky_blue_add.png';
import HARD from './assets/images/purple_add.png';
import yellPeople from './assets/images/yell_people.png';
import {colors} from './assets/colors';
import {setWarn} from './bll/reducer';

import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';
import {faMugSaucer} from '@fortawesome/free-solid-svg-icons/faMugSaucer';

const Stack = createStackNavigator();

export const Navigate = props => {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
};

function RootNavigator(props) {
  const dispatch = useDispatch();
  const mode = useSelector(state => state.app.mode);
  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];
  console.log(activeColors);
  const mainColor = activeColors.mainColor;
  console.log(mainColor);

  const bgStartColor = theme === 'dark' ? '#000000' : '#ffffff';
  const titleColor = activeColors.mainColor;
  const findAddImage = () => {
    if (mode === 'SPICY') {
      return SPICY;
    }
    if (mode === 'EXTREME') {
      return EXTREME;
    }
    if (mode === 'EASY') {
      return EASY;
    }
    if (mode === 'HARD') return HARD;
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {backgroundColor: bgStartColor},
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({navigation, route}) => ({
          title: 'HOME'.toUpperCase(),
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: bgStartColor,
          },
        })}
      />
      <Stack.Screen
        name="Mode"
        component={ModePage}
        options={({navigation, route}) => ({
          title: 'РЕДАКТОР'.toUpperCase(),
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: bgStartColor,
          },
          headerLeft: () => (
            // <ImgButton
            //   img={theme === 'dark' ? crossBlack : cross}
            //   imgWidth={30}
            //   imgHeight={30}
            //   wrapImgWidth={70}
            //   wrapImgHeight={70}
            // />
            <FontAwesomeIcon icon={faMugSaucer} color={mainColor} />
          ),
          headerRight: () => (
            // <ImgButton
            //   onPress={() => {
            //     navigation.navigate('Settings');
            //   }}
            //   img={theme === 'dark' ? settings : blackSettings}
            //   imgWidth={30}
            //   imgHeight={30}
            //   wrapImgWidth={70}
            //   wrapImgHeight={70}
            // />
            <FontAwesomeIcon icon={faMugSaucer} color={mainColor} size={32} />
          ),
        })}
      />
      <Stack.Screen
        name="Question"
        component={QuestionScreen}
        options={({navigation, route}) => ({
          title: 'РЕДАКТОР'.toUpperCase(),
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: bgStartColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Mode');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
          headerRight: () => (
            <ImgButton
              onPress={() => {
                dispatch(setWarn(true));
              }}
              img={findAddImage()}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={({navigation, route}) => ({
          title: 'НАСТРОЙКИ'.toUpperCase(),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: titleColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Mode');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />
      <Stack.Screen
        name="Edit"
        component={EditScreen}
        options={({navigation, route}) => ({
          title: 'РЕДАКТОР'.toUpperCase(),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: titleColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Mode');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
          headerRight: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Settings');
              }}
              img={theme === 'dark' ? settings : blackSettings}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />
      <Stack.Screen
        name="Rules"
        component={RulesScreen}
        options={({navigation, route}) => ({
          title: 'ПРАВИЛА'.toUpperCase(),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: titleColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Settings');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />

      <Stack.Screen
        name="Buy"
        component={BuyScreen}
        options={({navigation, route}) => ({
          title: 'ПОКУПКИ'.toUpperCase(),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: titleColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Settings');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />

      <Stack.Screen
        name="Players"
        component={PlayersScreen}
        options={({navigation, route}) => ({
          title: 'ИГРОКИ'.toUpperCase(),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: 'MontserratAlternates-Regular',
            color: titleColor,
          },
          headerLeft: () => (
            <ImgButton
              onPress={() => {
                navigation.navigate('Settings');
              }}
              img={theme === 'dark' ? cross : crossBlack}
              imgWidth={30}
              imgHeight={30}
              wrapImgWidth={70}
              wrapImgHeight={70}
            />
          ),
        })}
      />
    </Stack.Navigator>
  );
}
