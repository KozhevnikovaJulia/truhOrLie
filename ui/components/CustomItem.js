import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {StyleSheet, View, Text} from 'react-native';
import {ImgButton} from '../components/ImgButton';
import cross from '../../assets/images/white_cross.png';
import crossBlack from '../../assets/images/black_cross.png';
import {setcustomData} from '../../bll/saveReducer';
import {colors} from '../../assets/colors';

export const CustomItem = props => {
  const {question} = props;
  const dispatch = useDispatch();
  const customData = useSelector(state => state.save.customData);
  const theme = useSelector(state => state.save.theme);
  let activeColors = colors[theme];

  const onPressDelete = question => {
    const newCustomData = customData.filter(item => item.fact !== question);
    dispatch(setcustomData(newCustomData));
  };

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.taskText, {color: activeColors.titleColor}]}>
        {question}
      </Text>
      <ImgButton
        onPress={() => {
          onPressDelete(question);
        }}
        img={theme === 'dark' ? cross : crossBlack}
        imgWidth={30}
        imgHeight={30}
        wrapImgWidth={70}
        wrapImgHeight={70}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  taskText: {
    fontSize: 25,
    lineHeight: 40,
    fontFamily: 'MontserratAlternates-Regular',
  },
});
