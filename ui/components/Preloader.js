import React from 'react';
import {useSelector} from 'react-redux';
import {StyleSheet, View, ActivityIndicator, Text} from 'react-native';
import {colors} from '../../assets/colors';

export const Preloader = props => {
  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];
  return (
    <View
      style={[
        styles.indicatorWrapper,
        {backgroundColor: activeColors.backgroundColor},
      ]}>
      <ActivityIndicator
        style={styles.indicator}
        size={'large'}
        color={activeColors.mainColor}
      />
      <Text style={[styles.text, {color: activeColors.titleColor}]}>
        Loading...
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  indicatorWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
  indicator: {},
  text: {
    fontSize: 20,
    fontFamily: 'MontserratAlternates-Regular',
    lineHeight: 25,
    marginTop: 12,
  },
});
