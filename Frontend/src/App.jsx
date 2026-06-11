import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import './App.css'
import UserForm from './Components/Form';
import UserTable from './Components/Table';

function App() {
  const [refresh, setRefresh] = useState(false);
   const [editUser, setEditUser] = useState(null);

    const handleUserAdded = () => {
        setRefresh(!refresh);
    };

  return (
    <>
      <UserForm onUserAdded={handleUserAdded}
        editUser={editUser}
        setEditUser={setEditUser} />
      <UserTable refresh={refresh} 
        setEditUser={setEditUser}/>
    </>
  )
}

export default App




