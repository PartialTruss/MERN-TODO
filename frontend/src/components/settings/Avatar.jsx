import { Avatar } from "@mui/material";

const AvatarImage = ({ username }) => {
  return (
    <Avatar
      sx={{
        width: 76,
        height: 76,
        bgcolor: "#C46A64",
        color: "#F4F1DE",
        fontWeight: 700,
        fontSize: "1.35rem",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
      }}
    >
      {username && username.trim().length > 0
        ? username
            .split(" ")
            .map((word) => word.charAt(0))
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : ""}
    </Avatar>
  );
};

export default AvatarImage;
