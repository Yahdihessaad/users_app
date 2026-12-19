import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { supprimerUser } from "./actions";
import { useNavigate } from "react-router-dom";

export default function Userslist(){
    const users = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const [page,setpage]=useState(1)
    const parPage=5
    const debut=(page-1)*parPage
    const usersPage = users.slice(debut,debut+parPage)
    const totalPages = Math.ceil(users.length/parPage) || 1

    return(
       <div className="card">
        <div className="card-body">
            <h2 className="mb-3">Liste des utilisateurs</h2>

            <table className="table table-striped table-bordered align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Nom d'utilisateur</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {usersPage.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.nom}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => dispatch(supprimerUser(user.id))}>Supprimer</button>

                                <button className="btn btn-sm btn-warning ms-2" onClick={()=>navigate(`/modifier/${user.id}`)}>Modifier</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center">
                <button className="btn btn-sm btn-outline-secondary" disabled={page===1} onClick={()=>setpage(page-1)}>Précédent</button>
                <span>Page {page} / {totalPages}</span>
                <button className="btn btn-sm btn-outline-secondary" disabled={page>=totalPages} onClick={()=>setpage(page+1)}>Suivant</button>
            </div>
        </div>
       </div>
    )
}
