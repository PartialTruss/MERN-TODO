import {
  ArchiveOutlined,
  BarChartOutlined,
  DarkModeOutlined,
  FormatQuoteOutlined,
  HomeOutlined,
  LightModeOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../context/Themecontext";

const drawerWidth = 248;

const primaryLinks = [
  { text: "Home", icon: <HomeOutlined fontSize="small" />, link: "/home" },
  {
    text: "Archives",
    icon: <ArchiveOutlined fontSize="small" />,
    link: "/archives",
  },
  {
    text: "Statistics",
    icon: <BarChartOutlined fontSize="small" />,
    link: "/statistics",
  },
  {
    text: "Quotes",
    icon: <FormatQuoteOutlined fontSize="small" />,
    link: "/quotes",
  },
];

const secondaryLinks = [
  {
    text: "Settings",
    icon: <SettingsOutlined fontSize="small" />,
    link: "/settings",
  },
];

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function ResponsiveDrawer() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [username, setUsername] = useState("");
  const location = useLocation();
  const { isDarkTheme, toggleTheme } = useTheme();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      const decodedToken = JSON.parse(atob(token.split(".")[1]));
      setUsername(decodedToken.username);
    }
  }, []);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const renderNavItem = ({ text, icon, link }) => {
    const isActive = location.pathname.startsWith(link);

    return (
      <ListItem key={text} disablePadding sx={{ mb: 0.75 }}>
        <ListItemButton
          component={Link}
          to={link}
          onClick={handleDrawerClose}
          sx={{
            position: "relative",
            borderRadius: "14px",
            px: 1.5,
            py: 1.1,
            gap: 1.25,
            overflow: "hidden",
            backgroundColor: isActive
              ? "rgba(244, 241, 222, 0.18)"
              : "transparent",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: "18%",
              bottom: "18%",
              width: 3,
              borderRadius: "0 999px 999px 0",
              backgroundColor: isActive ? "#F4F1DE" : "transparent",
              transition: "background-color 0.2s ease",
            },
            "&:hover": {
              backgroundColor: isActive
                ? "rgba(244, 241, 222, 0.24)"
                : "rgba(244, 241, 222, 0.1)",
            },
            transition: "background-color 0.2s ease, transform 0.2s ease",
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 34,
              color: "#F4F1DE",
              opacity: isActive ? 1 : 0.78,
            }}
          >
            {icon}
          </ListItemIcon>
          <ListItemText
            primary={text}
            primaryTypographyProps={{
              fontFamily: "main-regular, sans-serif",
              fontSize: "0.95rem",
              fontWeight: isActive ? 700 : 500,
              letterSpacing: "0.01em",
              color: "#F4F1DE",
            }}
          />
        </ListItemButton>
      </ListItem>
    );
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        px: 1.75,
        py: 2.25,
        background:
          "linear-gradient(180deg, #C46A64 0%, #B85F5A 55%, #A95550 100%)",
      }}
    >
      <Box sx={{ px: 1, mb: 3 }}>
        <Typography
          sx={{
            fontFamily: "main-bold, sans-serif",
            color: "#F4F1DE",
            fontSize: "1.55rem",
            lineHeight: 1,
            letterSpacing: "0.02em",
          }}
        >
          Todo
        </Typography>
        <Typography
          sx={{
            mt: 0.75,
            color: "rgba(244, 241, 222, 0.72)",
            fontFamily: "main-regular, sans-serif",
            fontSize: "0.78rem",
          }}
        >
          Plan with clarity
        </Typography>
      </Box>

      {username && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            mb: 2.5,
            mx: 0.25,
            px: 1.25,
            py: 1.1,
            borderRadius: "16px",
            backgroundColor: "rgba(244, 241, 222, 0.12)",
            border: "1px solid rgba(244, 241, 222, 0.14)",
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "#F4F1DE",
              color: "#C46A64",
              fontSize: "0.85rem",
              fontWeight: 700,
            }}
          >
            {getInitials(username)}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                color: "rgba(244, 241, 222, 0.7)",
                fontSize: "0.7rem",
                fontFamily: "main-regular, sans-serif",
              }}
            >
              Signed in
            </Typography>
            <Typography
              noWrap
              sx={{
                color: "#F4F1DE",
                fontSize: "0.92rem",
                fontFamily: "main-regular, sans-serif",
                fontWeight: 600,
              }}
            >
              {username}
            </Typography>
          </Box>
        </Box>
      )}

      <Typography
        sx={{
          px: 1.5,
          mb: 1,
          color: "rgba(244, 241, 222, 0.55)",
          fontSize: "0.68rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontFamily: "main-regular, sans-serif",
        }}
      >
        Menu
      </Typography>

      <List sx={{ flexGrow: 1, py: 0 }}>
        {primaryLinks.map(renderNavItem)}
      </List>

      <Box sx={{ mt: "auto" }}>
        <Divider
          sx={{
            borderColor: "rgba(244, 241, 222, 0.16)",
            mb: 1.5,
            mx: 0.5,
          }}
        />
        <List sx={{ py: 0 }}>{secondaryLinks.map(renderNavItem)}</List>
      </Box>
    </Box>
  );

  const container =
    window !== undefined ? () => window.document.body : undefined;

  const drawerPaperSx = {
    boxSizing: "border-box",
    width: drawerWidth,
    borderRight: "none",
    backgroundImage: "none",
    backgroundColor: "#C46A64",
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        height: "100%",
        backgroundColor: "var(--bg-app)",
      }}
    >
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "transparent",
          boxShadow: "none",
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backdropFilter: { xs: "blur(8px)", sm: "none" },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <IconButton
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 2,
              display: { sm: "none" },
              color: "var(--text-primary)",
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton
            aria-label="toggle theme"
            onClick={toggleTheme}
            sx={{
              color: "var(--text-primary)",
              backgroundColor: "var(--bg-surface)",
              "&:hover": {
                backgroundColor: "var(--bg-surface-hover)",
              },
            }}
          >
            {isDarkTheme ? <LightModeOutlined /> : <DarkModeOutlined />}
          </IconButton>
        </Toolbar>
        <Divider sx={{ borderColor: "var(--border-soft)" }} />
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="navigation"
      >
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": drawerPaperSx,
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              ...drawerPaperSx,
              boxShadow: "10px 0 30px rgba(61, 64, 91, 0.18)",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          backgroundColor: "var(--bg-app)",
          color: "var(--text-primary)",
          paddingX: { xs: "16px", sm: "10px", md: "120px" },
          paddingBottom: "40px",
          transition: "background-color 0.25s ease, color 0.25s ease",
        }}
      >
        <Toolbar sx={{ flexShrink: 0 }} />
        <Box sx={{ flex: 1, width: "100%", minHeight: 0 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
