import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouUser } from "./actions";

export default function Ajouter(){

    const dispatch = useDispatch();
    const navigate=useNavigate();
    const users = useSelector(state=>state);

    const [nom,setnom]=useState("")
    const [username,setusername]=useState("")
    const [email,setemail]=useState("")

    function userAjouter(e){
       e.preventDefault();
        const nouveauId = users.length > 0
    ? Math.max(...users.map(u => u.id)) + 1
    : 1;

        const nouvelUser ={
            id:nouveauId,
            nom:nom,
            username:username,
            email:email,
        }
        dispatch(ajouUser(nouvelUser))
        navigate('/')
    }

    return(
        <>
        <h2 className="mb-3">Ajouter un utilisateur</h2>
        <form onSubmit={userAjouter} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" value={nom} onChange={(e)=>setnom(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Nom d'utilisateur</label>
                <input type="text" className="form-control" value={username} onChange={(e)=>setusername(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="text" className="form-control" value={email} onChange={(e)=>setemail(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">Ajouter l'utilisateur</button>
        </form>
        </>
    );
}
