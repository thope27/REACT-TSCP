import Counter from "./components/Counter";
import Greeting from "./components/Greeting"



const App = () => {
  return (
    <section className="container py-lg-5 bg-danger rounded-3 text-white">
      <Greeting name="Alice" />
      <Counter />
    </section>
  );
};

export default App;
