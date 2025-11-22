import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { resetPinAttempt } from '../redux/actions/keyboardActions';
import './../styles.css'; 

const Display = () => {
  const enteredPin = useSelector((state) => state.keyboard.enteredPin);
  const isAccessGranted = useSelector((state) => state.keyboard.isAccessGranted);
  const isPinEntryMode = useSelector((state) => state.keyboard.isPinEntryMode);
  const currentInput = useSelector((state) => state.calculator.currentInput);
  const displayValue = useSelector((state) => state.calculator.displayValue);

  const dispatch = useDispatch();

  const displayedText = isPinEntryMode ?
    isAccessGranted ? "Access Granted" : "*".repeat(enteredPin.length) :
    displayValue || currentInput; // Для калькулятора отображаем currentInput, если displayValue пуст

  const displayStyle = {
    backgroundColor: isAccessGranted ? 'lightgreen' : 'white',
    color: isAccessGranted ? 'darkgreen' : 'black',
  };

  const handleClickAccessGranted = () => {
    if (isAccessGranted) {
      dispatch(resetPinAttempt());
    }
  };

  return (
    <div
      className="display"
      style={displayStyle}
      onClick={isAccessGranted ? handleClickAccessGranted : undefined}
    >
      {displayedText || ' '} {/* Отображаем пробел, если текст пуст */}
    </div>
  );
};

export default Display;
