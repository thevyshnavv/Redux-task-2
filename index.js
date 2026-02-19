import { createStore, combineReducers } from "redux";

const counterReducer = (state = {value:0},action)=>{
    switch (action.type) {
    case "INCREMENT":
      return { value: state.value + 1 };

    default:
      return state;
  }
}
function userReducer(state = { name: "Guest" }, action) {
  switch (action.type) {
    case "SET_NAME":
      return { name: action.payload };

    default:
      return state;
  }
}
const rootReducer = combineReducers({
    counter:counterReducer,
    user:userReducer,
})
const store = createStore(rootReducer);

store.subscribe(()=>{
    console.log("state:", store.getState());
})
store.dispatch({type:"INCREMENT"})
store.dispatch({type:"SET_NAME", payload:"vyshnav"})
