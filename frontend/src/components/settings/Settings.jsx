import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { FormControlLabel, Switch } from "@mui/material";
import { useEffect, useState } from "react";
import { useTheme } from "../../context/Themecontext";
import Horizontalline from "../common/Horizontal_line";
import Title from "../common/Title";
import LogOut from "../form/LogOut";
import AvatarImage from "./Avatar";
import Info from "./Info";
import Links from "./Links";

const Settings = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const { isDarkTheme, toggleTheme } = useTheme();
  const hasGeminiKey = Boolean(import.meta.env.VITE_GEMINI_API_KEY);

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (token) {
      const decodedToken = JSON.parse(atob(token.split(".")[1]));
      setEmail(decodedToken.email);
      setUsername(decodedToken.username);
    }
  }, []);

  return (
    <>
      <div className="flex mt-10 gap-10 items-center">
        <AvatarImage username={username} />
        <section className="flex flex-col gap-1">
          <Info information={username} />
          <Info information={email} />
        </section>
      </div>
      <Horizontalline />
      <div className="mt-7">
        <Title section_title="Appearance" />
        <div className="mt-4 flex items-center gap-3">
          {isDarkTheme ? (
            <DarkModeOutlinedIcon sx={{ color: "var(--text-primary)" }} />
          ) : (
            <LightModeOutlinedIcon sx={{ color: "var(--text-primary)" }} />
          )}
          <FormControlLabel
            control={
              <Switch
                checked={isDarkTheme}
                onChange={toggleTheme}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#81B29A",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#81B29A",
                  },
                }}
              />
            }
            label={
              <span className="text-app">
                {isDarkTheme ? "Dark mode" : "Light mode"}
              </span>
            }
          />
        </div>
      </div>
      <Horizontalline />
      <div className="mt-7">
        <Title section_title="Agent referrer" />
        <p className="text-muted-app mt-3 text-sm max-w-xl">
          Gemini helps rewrite vague todos into clearer, higher-quality tasks
          from the New Task and Task Detail modals.
        </p>
        <p
          className={`mt-2 text-sm font-semibold ${
            hasGeminiKey ? "text-[#81B29A]" : "text-[#C46A64]"
          }`}
        >
          {hasGeminiKey
            ? "Gemini API key detected"
            : "Add VITE_GEMINI_API_KEY to frontend/.env, then restart Vite"}
        </p>
      </div>
      <Horizontalline />
      <div className="mt-7">
        <Title section_title="Connect" />
        <div className="list flex flex-col gap-5 mt-5">
          <Links
            href="https://github.com/PartialTruss"
            src="brand-github.svg"
            description="Find me on Github"
          />
          <Links
            href="https://www.linkedin.com/in/amirhosein-fallahan-224a2b27a/"
            src="brand-linkedin.svg"
            description="Checkout my Linkedin"
          />
          <Links
            src="brand-instagram.svg"
            description="Follow me on Instagram"
          />
        </div>
      </div>
      <Horizontalline />
      <div className="mb-5">
        <LogOut />
      </div>
    </>
  );
};

export default Settings;
