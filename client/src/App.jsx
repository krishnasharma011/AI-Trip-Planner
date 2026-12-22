
import Navbar from "./components/Navbar";
import TripCard from "./components/TripCard";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <h2>My Trips</h2>

        <TripCard
          destination="Goa"
          startLocation="Delhi"
          days={5}
          totalBudget={20000}
          preference="Beach"
        />

        <TripCard
          destination="Manali"
          startLocation="Agra"
          days={4}
          totalBudget={15000}
          preference="Mountains"
        />
      </main>
    </>
  );
}

export default App;
