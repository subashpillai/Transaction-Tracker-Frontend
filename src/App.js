import React from "react";
import CSVUpload from "./components/CSVUpload";
import Dashboard from "./components/Dashboard";
import RecordList from "./components/RecordList";
import DataGrid from "./components/DataGrid";

function App() {
  return (
    <div>
      <h1>Transit Mixer CSV Import</h1>
      <Dashboard />
      <CSVUpload />
      {/* <RecordList /> */}
      <DataGrid/>
    </div>
  );
}

export default App;

