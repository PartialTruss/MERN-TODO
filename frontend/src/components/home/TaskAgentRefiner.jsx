import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useState } from "react";
import toast from "react-hot-toast";
import { improveTaskWithGemini } from "../../api/gemini";

const TaskAgentRefiner = ({ title, description, onApply }) => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState(null);

  const handleImprove = async () => {
    try {
      setLoading(true);
      const result = await improveTaskWithGemini({ title, description });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Agent could not improve this task.");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!suggestion) return;
    onApply({
      title: suggestion.improvedTitle,
      description: suggestion.improvedDescription,
    });
    toast.success("Improved task applied.");
  };

  return (
    <Box className="agent-panel" sx={{ color: "var(--text-modal)" }}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={1}
        flexWrap="wrap"
      >
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
            Agent referrer
          </Typography>
          <Typography sx={{ fontSize: "0.8rem", opacity: 0.8 }}>
            Improve clarity, specificity, and quality with Gemini
          </Typography>
        </Box>
        <Button
          onClick={handleImprove}
          disabled={loading}
          startIcon={
            loading ? (
              <CircularProgress size={16} sx={{ color: "#3D405B" }} />
            ) : (
              <AutoAwesomeOutlinedIcon />
            )
          }
          sx={{
            backgroundColor: "#F2CC8F",
            color: "#3D405B",
            textTransform: "none",
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#e6be7d",
              boxShadow: "none",
            },
          }}
        >
          {loading ? "Reviewing..." : "Improve task"}
        </Button>
      </Box>

      {suggestion && (
        <Box mt={1.5} display="flex" flexDirection="column" gap={1}>
          {suggestion.score != null && (
            <Typography sx={{ fontSize: "0.85rem", fontWeight: 600 }}>
              Quality score: {suggestion.score}/10
            </Typography>
          )}
          <Box>
            <Typography sx={{ fontSize: "0.75rem", opacity: 0.7 }}>
              Suggested title
            </Typography>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 600 }}>
              {suggestion.improvedTitle}
            </Typography>
          </Box>
          {suggestion.improvedDescription && (
            <Box>
              <Typography sx={{ fontSize: "0.75rem", opacity: 0.7 }}>
                Suggested description
              </Typography>
              <Typography sx={{ fontSize: "0.9rem" }}>
                {suggestion.improvedDescription}
              </Typography>
            </Box>
          )}
          {suggestion.tips?.length > 0 && (
            <Box component="ul" sx={{ m: 0, pl: 2 }}>
              {suggestion.tips.map((tip) => (
                <li key={tip}>
                  <Typography sx={{ fontSize: "0.82rem", opacity: 0.9 }}>
                    {tip}
                  </Typography>
                </li>
              ))}
            </Box>
          )}
          <Button
            onClick={handleApply}
            sx={{
              alignSelf: "flex-start",
              backgroundColor: "#81B29A",
              color: "#3D405B",
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#6fa388",
                boxShadow: "none",
              },
            }}
          >
            Apply suggestion
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default TaskAgentRefiner;
