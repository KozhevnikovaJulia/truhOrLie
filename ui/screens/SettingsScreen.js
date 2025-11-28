import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  ScrollView,
  StyleSheet,
  Text,
  Share,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {ImgButton} from '../components/ImgButton';
import {colors} from '../../assets/colors';
import {setTheme, setWithAdditionalTask} from '../../bll/saveReducer';
import emptyCheckbox from '../../assets/images/white_empty_checkbox.png';
import fullCheckbox from '../../assets/images/white_full_checkbox.png';
import blackEmptyCheckbox from '../../assets/images/black_empty_checkbox.png';
import blackFullCheckbox from '../../assets/images/black_full_checkbox.png';

export const SettingsScreen = props => {
  const {navigation} = props;
  const dispatch = useDispatch();
  const theme = useSelector(state => state.save.theme);
  const customMode = useSelector(state => state.app.customMode);
  const withAdditionalTask = useSelector(
    state => state.save.withAdditionalTask,
  );

  let activeColors = colors[theme];

  const onPressChangeTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    dispatch(setTheme(newTheme));
  };
  const onPressBuy = () => {
    navigation.navigate('Buy');
  };
  const onPressRules = () => {
    navigation.navigate('Rules');
  };
  const onPressAdditionalTask = () => {
    dispatch(setWithAdditionalTask(!withAdditionalTask));
  };
  const onPressShare = async () => {
    try {
      const result = await Share.share({
        message: 'Мне нравится приложение',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      Alert.alert(error.message);
    }
  };
  const findCheckView = () => {
    if (theme === 'dark' && withAdditionalTask) {
      return fullCheckbox;
    } else if (theme === 'dark' && !withAdditionalTask) {
      return emptyCheckbox;
    } else if (theme === 'light' && withAdditionalTask) {
      return blackFullCheckbox;
    } else if (theme === 'light' && !withAdditionalTask) {
      return blackEmptyCheckbox;
    }
  };

  return (
    <SafeAreaView style={styles.containerWrapper}>
      <ScrollView
        style={[
          styles.scrollView,
          {backgroundColor: activeColors.backgroundColor},
        ]}
        contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity onPress={onPressBuy} style={styles.wrap}>
          <Text style={[styles.title, {color: activeColors.titleColor}]}>
            Покупки
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressRules} style={styles.wrap}>
          <Text style={[styles.title, {color: activeColors.titleColor}]}>
            Правила
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressAdditionalTask} style={styles.wrap2}>
          <Text style={[styles.title, {color: activeColors.titleColor}]}>
            Дополнительное задание
          </Text>
          <ImgButton
            onPress={() => {}}
            img={findCheckView()}
            imgWidth={30}
            imgHeight={30}
            wrapImgWidth={70}
            wrapImgHeight={70}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressChangeTheme} style={styles.wrap}>
          <Text style={[styles.title, {color: activeColors.titleColor}]}>
            Сменить тему
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressShare} style={styles.wrap}>
          <Text style={[styles.title, {color: activeColors.titleColor}]}>
            Поделиться
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 25,
    fontFamily: 'MontserratAlternates-Regular',
    lineHeight: 25,
  },
  wrap: {
    marginBottom: 10,
    marginTop: 10,
  },
  wrap2: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: -7,
    marginTop: -7,
  },
});
