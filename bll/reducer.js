const SET_MODE = 'SET_MODE';
const SET_CUSTOM_MODE = 'SET_CUSTOM_MODE';
const SET_WARN = 'SET_WARN';
const SET_INFO = 'SET_INFO';

const initialState = {
  mode: 'EASY',
  customMode: false,
  warn: false,
  info: false,
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_MODE:
      return {...state, mode: action.mode};
    case SET_CUSTOM_MODE:
      return {...state, customMode: action.customMode};
    case SET_WARN:
      return {...state, warn: action.warn};
    case SET_INFO:
      return {...state, info: action.info};

    default:
      return state;
  }
};

export const setMode = mode => ({
  type: SET_MODE,
  mode,
});
export const setCustomMode = customMode => ({
  type: SET_CUSTOM_MODE,
  customMode,
});
export const setWarn = warn => ({
  type: SET_WARN,
  warn,
});
export const setInfo = info => ({
  type: SET_INFO,
  info,
});
