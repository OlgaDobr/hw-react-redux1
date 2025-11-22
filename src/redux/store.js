import { createStore, applyMiddleware } from 'redux';
import rootReducer from './reducers/rootReducer';
// import thunk from 'redux-thunk'; // Если понадобятся асинхронные действия

// const store = createStore(rootReducer, applyMiddleware(thunk));
const store = createStore(rootReducer);

export default store;
