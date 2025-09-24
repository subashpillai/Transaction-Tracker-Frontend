import React, { useState } from "react";
import axios from "axios";

const CSVUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Please select a CSV file.");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5003/api/import", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(`${res.data.message}. Rows imported: ${res.data.count}`);
    } catch (err) {
      console.error(err);
      setMessage("Error uploading CSV");
    }
  };

  return (
    <div>
      <h2>Upload CSV</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".csv" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CSVUpload;
