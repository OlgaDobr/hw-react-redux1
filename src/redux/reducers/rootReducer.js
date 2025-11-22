import { combineReducers } from 'redux';
import keyboardReducer from './keyboardReducer';
import calculatorReducer from './calculatorReducer';

const rootReducer = combineReducers({
  keyboard: keyboardReducer,
  calculator: calculatorReducer,
});

export default rootReducer;
