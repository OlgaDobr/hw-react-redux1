import { PRESS_KEY, BACKSPACE, ENTER_PIN, RESET_PIN_ATTEMPT } from '../actions/keyboardActions';

const CORRECT_PIN = '1234'; // Статичный верный пин-код

const initialState = {
  enteredPin: '',
  isAccessGranted: false,
  isPinEntryMode: true, // Флаг для переключения между режимом пароля и калькулятора
};

const keyboardReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRESS_KEY:
      if (state.enteredPin.length < 4 && !state.isAccessGranted && state.isPinEntryMode) {
        return {
          ...state,
          enteredPin: state.enteredPin + action.payload,
        };
      }
      return state;
    case BACKSPACE:
      if (state.enteredPin.length > 0 && !state.isAccessGranted && state.isPinEntryMode) {
        return {
          ...state,
          enteredPin: state.enteredPin.slice(0, -1),
        };
      }
      return state;
    case ENTER_PIN:
      if (state.isPinEntryMode) {
        if (state.enteredPin === CORRECT_PIN) {
          return {
            ...state,
            isAccessGranted: true,
            enteredPin: '', // Сбросим после успешного ввода
          };
        } else {
          // Можно добавить сообщение о неверном пин-коде, если нужно
          return {
            ...state,
            enteredPin: '', // Сбросим неверный ввод
          };
        }
      }
      return state;
    case RESET_PIN_ATTEMPT:
      return {
        ...state,
        isAccessGranted: false,
        enteredPin: '',
      };
    default:
      return state;
  }
};

export default keyboardReducer;
