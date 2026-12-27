import { Box, Typography } from "@mui/material";

const NoTask = () => {
  return (
    <Box
      marginTop="20px"
      display="flex"
      flexDirection="column"
      alignItems="center"
      sx={{ opacity: 0.95 }}
    >
      <img className="No-Task-Image" src="man-working.svg" alt="" />
      <Typography
        variant="h5"
        sx={{ mt: 1, textAlign: "center", color: "var(--text-primary)", opacity: 0.9 }}
      >
        Tasks you write show up here!
      </Typography>
    </Box>
  );
};

export default NoTask;
