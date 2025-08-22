import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Landing() {
  return (
    <>
      <h1>Landing Page</h1>
      <nav>
        <Link to="/join">Join</Link> | <Link to="/dashboard">Dashboard</Link> | <Link to="/call/sampleRoom123">Call</Link>
      </nav>
    </>
  );
}

function Join() {
  return <h1>Join Page</h1>;
}

function Dashboard() {
  return <h1>Dashboard Page</h1>;
}

function CallPage() {
  return <h1>Call Page</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/join" element={<Join />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/call/:roomId" element={<CallPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
