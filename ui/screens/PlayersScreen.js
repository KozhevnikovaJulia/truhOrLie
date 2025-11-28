import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  Share,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {ImgButton} from '../components/ImgButton';
import {Player} from '../components/Player';
import {colors} from '../../assets/colors';
import {setPlayers} from '../../bll/saveReducer';
import yellAdd from '../../assets/images/yell_add.png';
import yellPlay from '../../assets/images/yell_play.png';

export const PlayersScreen = props => {
  const {navigation} = props;
  const dispatch = useDispatch();
  const theme = useSelector(state => state.save.theme);
  const players = useSelector(state => state.save.players);
  let activeColors = colors[theme];

  const onPressAddPlayer = () => {
    const updatePlayers = players.map(item => {
      return {
        id: item.id,
        sex: item.sex,
        name: item.name,
      };
    });
    updatePlayers.push({
      id: Math.floor(Math.random() * 10000000),
      sex: 'man',
      name: '',
    });
    dispatch(setPlayers(updatePlayers));
  };

  const onPressPlay = () => {
    navigation.navigate('Mode');
  };

  return (
    <SafeAreaView
      style={[
        styles.containerWrapper,
        {backgroundColor: activeColors.backgroundColor},
      ]}>
      <ScrollView
        style={[
          styles.scrollView,
          {backgroundColor: activeColors.backgroundColor},
        ]}
        contentContainerStyle={styles.contentContainer}>
        {players.map(item => {
          return <Player id={item.id} />;
        })}
      </ScrollView>
      <View style={styles.btnWrap}>
        <ImgButton
          onPress={onPressAddPlayer}
          img={yellAdd}
          imgWidth={70}
          imgHeight={70}
          wrapImgWidth={70}
          wrapImgHeight={70}
        />
        <ImgButton
          onPress={onPressPlay}
          img={yellPlay}
          imgWidth={70}
          imgHeight={70}
          wrapImgWidth={70}
          wrapImgHeight={70}
        />
      </View>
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
  btnWrap: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    width: Dimensions.get('window').width * 1,
  },
});
