import { PRESS_KEY, ENTER_PIN, BACKSPACE, RESET_PIN_ATTEMPT } from '../actions/keyboardActions';

const initialState = {
  displayValue: '',
  currentInput: '',
  result: null,
};

const calculatorReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRESS_KEY:
      // В режиме калькулятора:
      if (!state.isPinEntryMode) { // Предполагаем, что isPinEntryMode есть в другом редьюсере
        const key = action.payload;
        if (key === '=') {
          try {
            // Используем eval для расчета. Будьте осторожны с eval в реальных приложениях!
            const calculatedResult = eval(state.currentInput);
            return {
              ...state,
              displayValue: state.currentInput,
              currentInput: String(calculatedResult),
              result: calculatedResult,
            };
          } catch (error) {
            return {
              ...state,
              displayValue: 'Error',
              currentInput: '',
              result: null,
            };
          }
        } else if (key === 'C') { // Кнопка очистки
          return {
            ...state,
            displayValue: '',
            currentInput: '',
            result: null,
          };
        } else {
          return {
            ...state,
            currentInput: state.currentInput + key,
            displayValue: state.currentInput + key, // Отображаем текущий ввод
          };
        }
      }
      return state;
    case BACKSPACE:
      if (!state.isPinEntryMode && state.currentInput.length > 0) {
        return {
          ...state,
          currentInput: state.currentInput.slice(0, -1),
          displayValue: state.displayValue.slice(0, -1),
        };
      }
      return state;

    // Переключение режима, если оно будет реализовано
    case 'SWITCH_TO_CALCULATOR':
      return {
        ...initialState, // Сбросим состояние калькулятора при переключении
        displayValue: '',
        currentInput: '',
      };
    default:
      return state;
  }
};

export default calculatorReducer;
