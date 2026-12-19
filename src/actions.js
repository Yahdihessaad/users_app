import { USER_ACTIONS } from "./types";

export const ajouUser=(user) =>({
    type:USER_ACTIONS.AJOUTER_USER,
    payload:user
})
export const supprimerUser=(id) =>({
    type:USER_ACTIONS.DELETE_USER,
    payload:id
})
export const modifierUser=(user) =>({
    type:USER_ACTIONS.MODIFIER_USER,
    payload:user
})
