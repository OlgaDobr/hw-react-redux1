export const PRESS_KEY = 'PRESS_KEY';
export const BACKSPACE = 'BACKSPACE';
export const ENTER_PIN = 'ENTER_PIN';
export const RESET_PIN_ATTEMPT = 'RESET_PIN_ATTEMPT';

export const pressKey = (key) => ({
  type: PRESS_KEY,
  payload: key,
});

export const backspace = () => ({
  type: BACKSPACE,
});

export const enterPin = () => ({
  type: ENTER_PIN,
});

export const resetPinAttempt = () => ({
  type: RESET_PIN_ATTEMPT,
});
