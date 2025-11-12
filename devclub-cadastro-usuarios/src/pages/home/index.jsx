import { useEffect, useState, useRef } from 'react'
import '../home/style.css'
import Lixeira from '../../assets/lixeira.svg'
import api from '../../services/api'

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers() {

    const response = await api.get('/usuarios')
    setUsers(response.data)
  }

  async function createUsers() {

    const response = await api.post('/usuarios', {

      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value

    })

    getUsers()
    inputName.current.value = ''
    inputAge.current.value = ''
    inputEmail.current.value = ''
  }

    async function deleteUsers(id) {

    await api.delete(`/usuarios/${id}`)
    getUsers()
  }

  useEffect(() => {
    getUsers()
    createUsers()

  }, [])


  return (

    <div className="container">

      <form>
        <h1>Cadastro de Usuarios</h1>
        <input type="text" name='nome' placeholder='Nome' ref={inputName} />
        <input type="number" name='age' placeholder='Idade' ref={inputAge} />
        <input type="email" name='email' placeholder='E-mail' ref={inputEmail} />

        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img src={Lixeira} alt="delete" />
          </button>
        </div>
      ))}

    </div>
  )
}

export default Home
