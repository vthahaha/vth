function App() {
  const env = process.env.REACT_APP_ENV || "unknown";
  const apiUrl = process.env.REACT_APP_API_URL || "none";
  return (
    <div>
      <h1>
        Environment: <strong>{env}</strong>
      </h1>
      <h2>
        API: <strong>{apiUrl}</strong>
      </h2>
    </div>
  );
}

export default App;