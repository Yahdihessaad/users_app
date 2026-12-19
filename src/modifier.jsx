import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate ,useParams} from "react-router-dom";
import { modifierUser } from "./actions";

export default function Modifier(){
    const {id}=useParams();
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const users = useSelector(state=>state);
    const user = users.find((u)=>u.id===Number(id))

    const [nom,setnom]=useState(user?.nom ?? "")
    const [username,setusername]=useState(user?.username ?? "")
    const [email,setemail]=useState(user?.email ?? "")

    function userModifier(e){
        e.preventDefault();
        dispatch(modifierUser({
            id:Number(id),
            nom,
            username,
            email,
        }))
        navigate('/')
    }

    if (!user) {
        return <p>Utilisateur introuvable</p>;
    };

    return(
        <>
        <h2 className="mb-3">Modifier l'utilisateur</h2>
        <form onSubmit={userModifier} className="card card-body">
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
            <button type="submit" className="btn btn-primary">modifier l'utilisateur</button>
        </form>
        </>
    );
}
