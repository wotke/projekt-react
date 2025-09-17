// function UserProfile(props) {
//     return (
//         <div className="user-profile">
//             <h2>{props.name}</h2>
//             <p>{props.description}</p>
//         </div>
//     )
// }

// export default UserProfile
import { useState } from "react"
function UserProfile({name, description}) {

    const [likes, setLikes] = useState(0);

    function handleLike() {
        setLikes(likes + 1);
        console.log("Profil zostal polubiony");
    }

    return (
        <div className="user-profile">
            <h2>{name}</h2>
            <p>{description}</p>
            <p>Polubienia: {likes}</p>
            <button onClick={handleLike}>
                Polub
            </button>
        </div>
    )
}

export default UserProfile