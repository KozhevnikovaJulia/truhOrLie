const SET_THEME = 'SET_THEME';
const SET_CUSTOM_DATA = 'SET_CUSTOM_DATA';
const SET_DATA_ALL = 'SET_DATA_ALL';
const SET_WITH_ADDITIONAL_TASK = 'SET_WITH_ADDITIONAL_TASK';
const SET_PLAYERS = 'SET_PLAYERS';

const initialState = {
  theme: 'red',
  customData: [],
  dataAll: [],
  withAdditionalTask: true,
  players: [
    {
      id: 555555,
      sex: 'man',
      name: '',
    },

    {
      id: 777777,
      sex: 'woman',
      name: '',
    },
  ],
};

export const saveReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_THEME:
      return {...state, theme: action.theme};
    case SET_CUSTOM_DATA:
      return {...state, customData: action.customData};
    case SET_DATA_ALL:
      return {...state, dataAll: action.dataAll};
    case SET_WITH_ADDITIONAL_TASK:
      return {...state, withAdditionalTask: action.withAdditionalTask};
    case SET_PLAYERS:
      return {...state, players: action.players};
    default:
      return state;
  }
};

export const setTheme = theme => ({type: SET_THEME, theme});
export const setcustomData = customData => ({
  type: SET_CUSTOM_DATA,
  customData,
});
export const setDataAll = dataAll => ({
  type: SET_DATA_ALL,
  dataAll,
});
export const setWithAdditionalTask = withAdditionalTask => ({
  type: SET_WITH_ADDITIONAL_TASK,
  withAdditionalTask,
});
export const setPlayers = players => ({
  type: SET_PLAYERS,
  players,
});
