import React from 'react';
import {store} from './bll/store';
import {StyleSheet, SafeAreaView} from 'react-native';
import {Provider} from 'react-redux';
import {Navigate} from './Navigate';

export const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <Navigate />
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    textAlign: 'center',
  },
});
