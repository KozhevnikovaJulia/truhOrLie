import React from 'react';
import {StyleSheet, TouchableOpacity, Image, View} from 'react-native';

export const ImgButton = props => {
  const {onPress, img, imgWidth, imgHeight, wrapImgWidth, wrapImgHeight} =
    props;
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.appButtonContainer,
          {width: wrapImgWidth, height: wrapImgHeight},
        ]}>
        <Image
          style={[styles.img, {width: imgWidth, height: imgHeight}]}
          source={img}
        />
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  appButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
  },
});
