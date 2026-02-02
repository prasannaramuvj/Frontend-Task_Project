import { Provider } from "react-redux";
import store from "./store";
import Navbar from "./Navbar";
import Product from "./Product";

function App() {
  return (
    <Provider store={store}>
      <Navbar />
      <Product />
    </Provider>
  );
}

export default App;
