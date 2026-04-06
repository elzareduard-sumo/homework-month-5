import './userCard.css';
export  default function UserCard({ user}) {
    return (
        <div className="user-card">
            <img src={user.img} alt={`Аватар ${user.Name}`} className="user-avatar" />
            <div className='user-info'>
                <h3>{user.Name}</h3>
                <p><span>Vozrast:</span> {user.Age}</p>
                <p><span>Gorod:</span> {user.City}</p>
            </div>
            </div>
    )
}