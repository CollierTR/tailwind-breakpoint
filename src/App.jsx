import "./index.css";

function App() {
  return (
    <>
      <div className="grid place-content-center h-screen text-4xl md:text-6xl lg:text-8xl">
        <h1 className="block md:hidden">sm</h1>
        <h1 className="hidden md:block lg:hidden">md</h1>
        <h1 className="hidden lg:block xl:hidden">lg</h1>
        <h1 className="hidden xl:block 2xl:hidden">xl</h1>
        <h1 className="hidden 2xl:block">2xl</h1>
      </div>
    </>
  );
}

export default App;
