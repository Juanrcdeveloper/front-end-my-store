import React, { useEffect, useState } from 'react';
import axios from "axios";
import Login from "./componentes/Login";
import Register from "./componentes/Register";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const testApi = async () => {
      try {
        const response = await axios.get("http://localhost:3001");
        setData(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    testApi();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Mi Sistema de Login</h1>

      {/* Mostrando el mensaje del backend */}
      <div className="mb-4">
        {data && <code>{JSON.stringify(data.message)}</code>}
      </div>

      {/* Componentes Login y Register */}
      <Login />
      <Register />
    </div>
  );
}
export default App;


