import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {StyleSheet, View} from 'react-native';
import {ImgButton} from './ImgButton';
import {EditableSpan} from './EditableSpan';
import {setPlayers} from '../../bll/saveReducer';
import greyMan from '../../assets/images/grey_man.png';
import greyWoman from '../../assets/images/grey_woman.png';
import whiteMan from '../../assets/images/white_man.png';
import whiteWoman from '../../assets/images/white_woman.png';
import blackMan from '../../assets/images/black_man.png';
import blackWoman from '../../assets/images/black_woman.png';
import cross from '../../assets/images/white_cross.png';
import crossBlack from '../../assets/images/black_cross.png';

export const Player = props => {
  const {navigation, id} = props;
  const dispatch = useDispatch();
  const theme = useSelector(state => state.save.theme);

  const players = useSelector(state => state.save.players);
  const currentPlayer = players.find(item => item.id === id);

  const findManView = () => {
    if (theme === 'dark') {
      return currentPlayer.sex === 'man' ? whiteMan : greyMan;
    } else {
      return currentPlayer.sex === 'man' ? blackMan : greyMan;
    }
  };
  const findWomanView = () => {
    if (theme === 'dark') {
      return currentPlayer.sex === 'woman' ? whiteWoman : greyWoman;
    } else {
      return currentPlayer.sex === 'woman' ? blackWoman : greyWoman;
    }
  };
  const onPressMan = selectedId => {
    const updatePlayers = players.map(item => {
      const selectedItem = {...item};
      selectedItem.sex = 'man';
      return item.id === selectedId ? selectedItem : item;
    });
    dispatch(setPlayers(updatePlayers));
  };
  const onPressWoman = selectedId => {
    const updatePlayers = players.map(item => {
      const selectedItem = {...item};
      selectedItem.sex = 'woman';
      return item.id === selectedId ? selectedItem : item;
    });
    dispatch(setPlayers(updatePlayers));
  };
  const onChangeName = (newValue, id) => {
    const updatePlayers = players.map(item => {
      const selectedItem = {...item};
      selectedItem.name = newValue;
      return item.id === id ? selectedItem : item;
    });
    dispatch(setPlayers(updatePlayers));
  };
  const onPressDelete = () => {
    const updatePlayers = players.filter(item => item.id !== id);
    dispatch(setPlayers(updatePlayers));
  };
  return (
    <View style={styles.wraper}>
      <ImgButton
        onPress={() => {
          onPressMan(id);
        }}
        img={findManView()}
        imgWidth={30}
        imgHeight={40}
        wrapImgWidth={40}
        wrapImgHeight={40}
      />
      <ImgButton
        onPress={() => {
          onPressWoman(id);
        }}
        img={findWomanView()}
        imgWidth={30}
        imgHeight={40}
        wrapImgWidth={40}
        wrapImgHeight={40}
      />
      <EditableSpan
        value={currentPlayer.name}
        onChange={onChangeName}
        name={id}
      />
      <ImgButton
        onPress={() => {
          onPressDelete(id);
        }}
        img={theme === 'dark' ? cross : crossBlack}
        imgWidth={30}
        imgHeight={30}
        wrapImgWidth={40}
        wrapImgHeight={40}
      />
    </View>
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
  wraper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
    marginBottom: 10,
  },
});
