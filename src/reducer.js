import { USER_ACTIONS } from "./types";

const initialisationState=[]
export default function userreducer(state=initialisationState,action) {
    switch (action.type) {
        case USER_ACTIONS.AJOUTER_USER:
            return [...state,action.payload]
        case USER_ACTIONS.DELETE_USER:
            return state.filter((u)=>u.id!==action.payload)
        case USER_ACTIONS.MODIFIER_USER:
            return state.map((u)=>u.id===action.payload.id?{...u,...action.payload}:u);
        default:
            return state;
    }
}
