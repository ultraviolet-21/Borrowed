import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Box from "@mui/material/Box";
import { useState } from "react";


export default function TagGrp() {
  const [value, setValue] = useState("all"); // default selected

  const handleFormat = (event, newValue) => {
    if (newValue !== null) {
      setValue(newValue);
    }
  };
  return (
  <Box display="flex" justifyContent="center" mt={4}>
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={handleFormat}
      aria-label="text formatting"
    >
      <ToggleButton value="all">All</ToggleButton>
      <ToggleButton value="new">New</ToggleButton>
      <ToggleButton value="popular">Popular</ToggleButton>
    </ToggleButtonGroup>
    </Box>
  );
}