function App () {
  const Users = ['icha', 'azizah', 'balqis', 'fanny', 'putri', 'rosel', 'anggun', 'widya']
  return (
    <>
    <h1 className="text-danger">Belajar Lopping</h1>
    <h3>daftar nama siswaa perempuan XI PPLG</h3>

    <ul>
      {Users.map((user, index)=> (
        <li key={index}>{user}</li>

      ))}
    
      
    </ul>
    </>
  )
}

export default App