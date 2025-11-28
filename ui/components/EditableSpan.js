import React, {useState} from 'react';
import {StyleSheet, View, TextInput, Text, Dimensions} from 'react-native';

export const EditableSpan = props => {
  const {value, onChange, name} = props;

  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(value);

  const activateEditMode = () => {
    setEditMode(true);
    setTitle(value);
  };
  const disactivateEditMode = () => {
    setEditMode(false);
    onChange(title, name);
  };
  return editMode ? (
    <View>
      <TextInput
        selectTextOnFocus={true}
        name={name}
        onChangeText={setTitle}
        onBlur={disactivateEditMode}
        value={title}
        style={styles.input}
      />
    </View>
  ) : (
    <View>
      <Text onPress={activateEditMode} style={styles.span}>
        {value}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 16,
    lineHeight: 20,
    color: 'black',
    borderRadius: 10,
    width: Dimensions.get('window').width * 0.5,
    padding: 10,
    backgroundColor: 'white',
    fontFamily: 'MontserratAlternates-Regular',
  },
  span: {
    height: 40,
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 16,
    lineHeight: 20,
    color: 'black',
    borderRadius: 10,
    width: Dimensions.get('window').width * 0.5,
    padding: 10,
    backgroundColor: 'white',
    fontFamily: 'MontserratAlternates-Regular',
  },
});
