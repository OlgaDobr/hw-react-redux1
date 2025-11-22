import React from 'react';
import { Provider, useSelector } from 'react-redux';
import store from './redux/store';
import Display from './components/Display';
import Keyboard from './components/Keyboard';
import './styles.css';

const AppContent = () => {
  const isPinEntryMode = useSelector((state) => state.keyboard.isPinEntryMode);
  const isAccessGranted = useSelector((state) => state.keyboard.isAccessGranted);

  return (
    <div className="app-container">
      <div className="title-bar">
        <p>{isPinEntryMode ? "Door Lock" : "Calculator"}</p>
      </div>
      <Display />
      <Keyboard />
      {!isAccessGranted && !isPinEntryMode && (
        <button onClick={() => store.dispatch({ type: 'SWITCH_TO_PIN' })} className="switch-button">
          Switch to PIN
        </button>
      )}
      {/* Добавим кнопку для переключения на калькулятор */}
      {isPinEntryMode && !isAccessGranted && (
        <button onClick={() => store.dispatch({ type: 'SWITCH_TO_CALCULATOR' })} className="switch-button">
          Switch to Calculator
        </button>
      )}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
