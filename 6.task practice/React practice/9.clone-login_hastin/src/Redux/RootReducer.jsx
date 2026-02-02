import { combineReducers } from '@reduxjs/toolkit';
import userReducer from './Reducer_File/UserReducer';
import containerReducer from './Reducer_File/ContainerReducer';

const rootReducer = combineReducers({
  user: userReducer,
  container : containerReducer,
});



export default rootReducer;