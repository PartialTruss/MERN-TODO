import { SortSharp } from "@mui/icons-material";
import { Box, FormControl, MenuItem, Select } from "@mui/material";

const FilterButton = ({ filterValue, handleFunction }) => {
  return (
    <Box display="flex" justifyContent="center">
      <FormControl size="small">
        <Select
          value={filterValue}
          onChange={(e) => handleFunction(e.target.value)}
          displayEmpty
          sx={{
            bgcolor: "var(--bg-filter)",
            color: "var(--text-on-accent)",
            paddingRight: "10px",
            borderRadius: "10px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&:hover": {
              bgcolor: "var(--bg-surface-hover)",
            },
            "& .MuiSvgIcon-root": {
              color: "var(--text-on-accent)",
            },
            transition: "background-color 0.2s ease",
          }}
          IconComponent={SortSharp}
        >
          <MenuItem value="all">
            <p>All</p>
          </MenuItem>
          <MenuItem value="completed">
            <p>Completed</p>
          </MenuItem>
          <MenuItem value="notCompleted">
            <p>Not Completed</p>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default FilterButton;
