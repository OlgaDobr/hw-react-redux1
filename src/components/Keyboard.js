import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { pressKey, backspace, enterPin } from '../redux/actions/keyboardActions';
import './../styles.css';

const Keyboard = () => {
  const dispatch = useDispatch();
  const isPinEntryMode = useSelector((state) => state.keyboard.isPinEntryMode);

  const handleKeyPress = (key) => {
    dispatch(pressKey(key));
  };

  const handleBackspace = () => {
    dispatch(backspace());
  };

  const handleEnter = () => {
    dispatch(enterPin());
  };

  // Кнопки для режима пароля
  const pinKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  // Кнопки для калькулятора
  const calculatorKeys = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+',
    'C', '<' // Добавим < как backspace для калькулятора
  ];

  const renderKey = (key) => {
    if (key === '<') {
      return (
        <button key={key} onClick={isPinEntryMode ? handleBackspace : () => dispatch(backspace())} className="key backspace">
          &lt;
        </button>
      );
    } else if (key === 'E') {
      return (
        <button key={key} onClick={handleEnter} className="key enter">
          E
        </button>
      );
    } else if (key === '=') {
      return (
        <button key={key} onClick={() => handleKeyPress('=')} className="key equals">
          =
        </button>
      );
    } else if (key === 'C') {
      return (
        <button key={key} onClick={() => handleKeyPress('C')} className="key clear">
          C
        </button>
      );
    }
    return (
      <button key={key} onClick={() => handleKeyPress(key)} className="key">
        {key}
      </button>
    );
  };

  return (
    <div className="keyboard">
      {isPinEntryMode ? (
        <>
          <div className="pin-keys">
            {pinKeys.slice(0, 3).map(renderKey)}
            {pinKeys.slice(3, 6).map(renderKey)}
            {pinKeys.slice(6, 9).map(renderKey)}
            {renderKey('0')}
            {renderKey('<')} {/* Кнопка Backspace */}
            {renderKey('E')} {/* Кнопка Enter */}
          </div>
        </>
      ) : (
        <div className="calculator-keys">
          {calculatorKeys.map(renderKey)}
        </div>
      )}
    </div>
  );
};

export default Keyboard;
