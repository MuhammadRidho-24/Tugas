import { useState } from 'react'
import Brody from './assets/image/Brody.jpg'
import Wiwi from './assets/image/jokowi ling colector.jpg'
import Wowo from './assets/image/pakwowo.jpg'
import Ney1 from './assets/image/neymar1.jpg'
import Ney2 from './assets/image/neymar2.jpg'
import Ney3 from './assets/image/neymar3.jpg'


function Gambar(props) {
  const [hover, setHover] = useState(false)

  return (
    <div
      style={{
        border: '3px solid #ffffffff',
        borderRadius: '10px',
        padding: '10px',
        width: '220px',
        textAlign: 'center',
        margin: '10px',
        display: 'inline-block',
        boxShadow: hover ? '0 0 15px rgba(0,0,0,0.3)' : 'none',
        transform: hover ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={props.img}
        alt={props.nama}
        style={{
          width: '200px',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '8px',
          transition: 'transform 0.3s ease',
          transform: hover ? 'scale(1.05)' : 'scale(1)',
        }}
      />
      <p style={{ marginTop: '8px', fontWeight: 'bold' }}>{props.nama}</p>
    </div>
  )
}

function App() {
  const gamgam = [
    { img: Brody, nama: 'Brody' },
    { img: Wiwi, nama: 'Wiwi' },
    { img: Wowo, nama: 'Wowo' },
    { img: Ney1, nama: 'Neymar' },
    { img: Ney2, nama: 'Prince' },
    { img: Ney3, nama: 'Neymar' },
  ]

  return (
    
    <div style={{ textAlign: 'center', backgroundColor: 'black', minHeight: '100vh', color: 'white' }}>
      <h1>GALERI MUSEUM KUNO</h1>
      
      <div>
        {gamgam.slice(0, 3).map((momo, index) => (
          <Gambar key={index} img={momo.img} nama={momo.nama} />
        ))}
      </div>
      <div>
        {gamgam.slice(3, 6).map((momo, index) => (
          <Gambar key={index} img={momo.img} nama={momo.nama} />
        ))}
      </div>
    </div>
  )
}

export default App

