import { useState } from 'react';
//import Greeting from './component/Greeting';
//import Header from './component/Header';
//import Footer from './component/Footer';
import Voiture from './component/Voiture';
import Personne from './component/Personne';

function handleClick() {
      alert("Bouton cliqué !");
  }

function Welcome(props) {
  return <h1>Bonjour, {props.name}!</h1>;
}

function App() {
  const [count, setCount] = useState(0);
return (    
    <div>
   <p>Compteur : {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <h2>Informations sur la voiture :</h2>
    <Voiture />
    <h1>Gestion d'une personne</h1>
    <Personne />

    </div>
  );
}

 // var myStyle = { fontSize: 100, color: '#FF0000' };
 // var i = 1;
 // return (
 //   <div>
 //     <Header></Header>
 //     <Greeting></Greeting>
 //     <Welcome name="John" />
 //     <Welcome name="Jane" />
 //     <Footer></Footer>
 //     
 //     {/* <h1>Hello, World!</h1> */}
 //     {/* <h1 style={myStyle}>Titre Stat-evenement-Hooks</h1> */}
 //     {/* <h3>{i == 1 ? 'True!' : 'False'}</h3> */}
 //     {/* <button onClick={handleClick}>Cliquez-moi</button> */}
 //   </div>
 // );

export default App;

////import logo from './logo.svg';
//import './App.css';
//import { useState } from 'react';
//function App() {
//  const [it, setIt] = useState(0);
//  
//  function handleClick() {
//    setIt(it + 1);
//  }
//
//  var myStyle = {
//    fontSize: '100',
//    color: 'red',
//    backgroundColor: 'yellow'
//  };
//  
//  return (
//    <div className="App">
//     <h1 style={myStyle}>Hello World</h1>
//     <h3>{it}</h3>
//     <button onClick={handleClick}>Click me</button>
//    </div>
//  );
//}
//
//export default App;
