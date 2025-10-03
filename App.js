
import './App.css';
import Navbar from './componenets/Navbar';
import TextForm from './componenets/TextForm';

function App() {
  return (
    <>
      {/* <Navbar title="Textutils raza" home="textutilsHome" /> { /*  * we cannot pass number as a prop it will give error because we have defined the prop type as string in navbar.js file */ }
      <Navbar title="Textutils"/>
      <div className="containers" />
      <TextForm heading="Enter the text to analyze" />
    </>
  );
}

export default App;
