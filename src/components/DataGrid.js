import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";

export default function QuickFilteringCustomLogic() {
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // Define columns (same structure as demoData gave you)
  const columns = [
    { field: "date", headerName: "Date", width: 120 },
    { field: "narration", headerName: "Narration", width: 300 },
    { field: "chqRefNo", headerName: "Chq./Ref.No", width: 180 },
    {
      field: "valueDate",
      headerName: "Value Date",
      width: 150,
      // Year filter logic
      getApplyQuickFilterFn: (value) => {
        if (!value || value.length !== 4 || !/\d{4}/.test(value)) return null;
        return (cellValue) => {
          const d = new Date(cellValue);
          return !isNaN(d) && d.getFullYear() === Number(value);
        };
      },
    },
    {
      field: "withdrawal",
      headerName: "Withdrawal",
      width: 120,
      type: "number",
    },
    { field: "deposit", headerName: "Deposit", width: 120, type: "number" },
    {
      field: "balance",
      headerName: "Closing Balance",
      width: 160,
      type: "number",
    },
  ];
  React.useEffect(() => {
    axios
      .get("http://localhost:5003/api/import")
      .then((res) => {
        const formatted = res.data.map((row) => ({
          id: row._id, // DataGrid needs this
          ...row,
        }));
        setRows(formatted);
      })
      .catch((err) => console.error("Error fetching transactions:", err))

      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pageSize={10}
        rowsPerPageOptions={[10, 25, 50]}
      />
    </Box>
  );
}
