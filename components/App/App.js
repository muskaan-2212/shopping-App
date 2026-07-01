
import './App.css';
import Product from "../Products/Product";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Food Shop</h1>
        <p style={{marginTop:8}}>Delicious food for everyone</p> 
      </header>
      <Product />
    </div>
  );
}

export default App;
