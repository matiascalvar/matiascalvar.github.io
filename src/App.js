import "./App.css";
import Footer from "./components/Footer/Footer";
import MainCard from "./components/MainCard/MainCard";
import Projects from "./components/Projects/Projects";

function App() {
  return (
    <div className="App">
      <main>
        <div className={"col1"}>
          <MainCard />
        </div>
        <div className={"col2"}>
          <Projects />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
