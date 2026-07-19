import Header from "./components/Header";
import MovieList from "./components/MovieList";
import TicketCart from "./components/TicketCart";

function App() {
  return (
    <>
      <Header />

      <div className="container">
        <MovieList />
        <TicketCart />
      </div>
    </>
  );
}

export default App;