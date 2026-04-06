import UserList from './components/UserList';
import './index.css';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', color: 'black', marginTop: '20px' }}>
        База данных наемников
      </h1>
      <UserList />
    </div>
  );
}

export default App;