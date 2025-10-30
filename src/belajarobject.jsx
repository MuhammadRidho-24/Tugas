
function App() {
const Jual = [
{ id:1, name:'Laptop', price: 10000000},
{ id:2, name:'mouse', price: 10000000},
{ id:3, name:'keyboard', price: 10000000}
]  
  
  return (
    <>
    <table className="table border text-center">
      <thead className="bg-dark text-light ">
        <tr >
        <td>No</td>
        <td>Name</td>
        <td>Price</td>
      </tr>
      </thead>
      <tbody>
      {Jual.map(Jual => (
        <tr>
        <td>{Jual.id}</td>
        <td>{Jual.name}</td>
        <td>{Jual.price}</td>
      </tr>

      ))}

      </tbody>
    </table>
    </>
  )
}

export default App