import { ADD_USER, LOGIN, LOGOUT } from "../ActionsTypes";


const UserState = {
  users: [{name:"admin",prenom:"admin",username:"admin",email:"admin@example.com",password:"admin123"}],
  currentUser: null,
};


export function AuthReducer(state = UserState, action) {
  switch (action.type) {
    case ADD_USER:
      return {...state, users: [...state.users, action.payload]};
    case LOGIN:
      return {...state, currentUser: action.payload};
    case LOGOUT:
      return {...state, currentUser: null};
    default:
      return state;
  }
}