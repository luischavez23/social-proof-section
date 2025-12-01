import RantingContainer from "./components/RatingContainer";
import Hero from "./components/Hero";
import ReviewContainer from "./components/ReviewContainer";
import Background from "./components/Background";

function App() {
  return (
    <main className="font-League-Spartan px-6 py-20 xl:px-70 relative xl:h-svh">
      <Background />
      <div className="xl:flex xl:justify-between gap-4 mb-12">
        <Hero />
        <RantingContainer />
      </div>
      <ReviewContainer />
    </main>
  );
}

export default App;
