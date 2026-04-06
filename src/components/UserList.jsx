import UserCard from "./UserCard";
import "./UserList.css";
export default function UserList() {
  const users = [
    {
      id: 1,
      Name: "V",
      Age: 27,
      City: "Найт-Сити",
      Active: true,
      img: "https://cdn.regnum.ru/uploads/pictures/news/2021/01/23/regnum_picture_1611384947151260_big.jpg",
    },
    {
      id: 2,
      Name: "Джеки Уэллс",
      Age: 30,
      City: "Хейвуд",
      Active: false, 
      img: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/33_5.png",
    },
    {
      id: 3,
      Name: "Панам Палмер",
      Age: 26,
      City: "Пустоши",
      Active: true,
      img: "https://i.pinimg.com/236x/e9/f5/1e/e9f51ed4735764262f90a5c4cdc7737f.jpg",
    },
    {
      id: 4,
      Name: "Джуди Альварес",
      Age: 24,
      City: "Кабуки",
      Active: true,
      img: "https://static.wikia.nocookie.net/cyberpunk8149/images/a/ac/%D0%94%D0%B6%D1%83%D0%B4%D0%B8_%D0%90%D0%BB%D1%8C%D0%B2%D0%B0%D1%80%D0%B5%D1%81_%28%D0%B8%D0%BD%D1%84%D0%BE%D0%B1%D0%BE%D0%BA%D1%81%29.png/revision/latest/smart/width/250/height/250?cb=20231220181903&path-prefix=ru",
    },
  ];

  return (
    <div className="user-list">
      {users
        .filter((user) => user.Active === true)
        .map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
    </div>
  );
}
