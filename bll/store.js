import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistStore, persistReducer} from 'redux-persist';
import {combineReducers, createStore} from 'redux';
import {reducer} from './reducer';
import {saveReducer} from './saveReducer';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['save'],
};

const rootReducer = combineReducers({
  app: reducer,
  save: saveReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
