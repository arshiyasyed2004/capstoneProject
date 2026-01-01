// import Dashboard from "./pages/Dashboard/Dashboard";

// function App() {
//   return <Dashboard />;
// }

// export default App;

// import Upload from "./pages/Upload/Upload";

// function App() {
//   return <Upload />;
// }
// export default App;

// import FieldSetup from "./pages/FieldSetup/FieldSetup";

// function App() {
//   return <FieldSetup />;
// }

// export default App;

// import Reports from "./pages/Reports/Reports";

// function App() {
//   return <Reports />;
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Dashboard from "./pages/Dashboard/Dashboard";
// import FieldSetup from "./pages/FieldSetup/FieldSetup";
// import Reports from "./pages/Reports/Reports";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />
//         <Route path="/field" element={<FieldSetup />} />
//         <Route path="/analysis" element={<Reports />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import { useState } from "react";
// import FieldSetup from "./pages/FieldSetup/FieldSetup";
// import Reports from "./pages/Reports/Reports";

// function App() {
//   const [selectedPlant, setSelectedPlant] = useState(null);

//   return (
//     <>
//       {!selectedPlant ? (
//         <FieldSetup onSelectPlant={setSelectedPlant} />
//       ) : (
//         <Reports plant={selectedPlant} onBack={() => setSelectedPlant(null)} />
//       )}
//     </>
//   );
// }

// export default App;

import { useState } from "react";
import FieldSetup from "./pages/FieldSetup/FieldSetup";
import Reports from "./pages/Reports/Reports";
import User from "./pages/User/User";

function App() {
  const [page, setPage] = useState("field"); // field | report | user
  const [selectedPlant, setSelectedPlant] = useState(null);

  return (
    <>
      {page === "field" && (
        <FieldSetup
          onSelectPlant={(plant) => {
            setSelectedPlant(plant);
            setPage("report");
          }}
          onOpenUser={() => setPage("user")}
        />
      )}

      {page === "report" && (
        <Reports plant={selectedPlant} onBack={() => setPage("field")} />
      )}

      {page === "user" && <User onBack={() => setPage("field")} />}
    </>
  );
}

export default App;
