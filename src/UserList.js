import { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log("Erreur API :", error);
      });
  }, []);


  return(
    <div style={{maxWidth: "48rem", margin: "0 auto"}}>

      <h2>Liste des utilisateurs</h2>

      {listOfUser.map((user) => (
        <div key={user.id} style={{border: "1px solid #ccc", margin: "10px", padding: "10px", borderRadius: "8px"}}
        >
          <p>
            <strong>Nom :</strong> {user.name}
          </p>
          <p>
            <strong>Email :</strong> {user.email}
          </p>
          <p>
            <strong>Ville :</strong> {user?.address?.city}
          </p>
        </div>
      ))}
    </div>
  );
}
