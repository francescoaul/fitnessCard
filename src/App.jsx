import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LoopIcon from "@mui/icons-material/Loop";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

export default function App() {
  const [favorite, setFavorite] = React.useState(false);

  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }); 

  return (
    <Card
      sx={{
        backgroundColor: "#1A1C1F",
        color: "#fff",
        borderRadius: 3,
        p: 2,
        maxWidth: 360,
      }}
    >
      <CardContent>
        {/* Top row: title (left) + timestamp (right) */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Leg Day
          </Typography>

          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.65)" }}>
            {formattedDate}
          </Typography>
        </Box>

        {/* Time + Reps */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <AccessTimeIcon sx={{ fontSize: 18, color: "gray" }} />
          <Typography variant="body2" color="gray">
            30 Min
          </Typography>

          <Box
            sx={{
              width: 2,
              height: 16,
              bgcolor: "rgba(255,255,255,0.2)",
              borderRadius: 1,
            }}
          />

          <LoopIcon sx={{ fontSize: 18, color: "gray" }} />
          <Typography variant="body2" color="gray">
            4x12 reps
          </Typography>
        </Box>

        {/* Metrics + vertical divider */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography variant="body1">Calories 802 Kcal</Typography>
          <Box
            sx={{
              width: 2,
              height: 18,
              bgcolor: "rgba(255,255,255,0.3)",
              borderRadius: 1,
            }}
          />
          <Typography variant="body1">Heart Rate 99 bpm</Typography>
        </Box>
      </CardContent>

      {/* Bottom actions */}
      <CardActions
        sx={{
          pt: 1,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start", // left side
          gap: 2,
        }}
      >
        {/* Favorite toggle */}
        <Box
          role="button"
          aria-label="toggle favorite"
          onClick={() => setFavorite((f) => !f)}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            color: favorite ? "#D5FF3F" : "rgba(255,255,255,0.7)",
            transition: "transform 0.15s ease, color 0.25s ease",
            "&:active": { transform: "scale(0.94)" },
          }}
        >
          {favorite ? (
            <FavoriteIcon sx={{ fontSize: 22 }} />
          ) : (
            <FavoriteBorderIcon sx={{ fontSize: 22 }} />
          )}
        </Box>

        {/* Delete icon */}
        <Box
          role="button"
          aria-label="delete workout"
          onClick={() => alert("Delete this workout")}
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            color: "rgba(255,255,255,0.7)",
            transition: "color 0.2s ease, transform 0.15s ease",
            "&:hover": { color: "#ff6161" },
            "&:active": { transform: "scale(0.94)" },
          }}
        >
          <DeleteForeverIcon sx={{ fontSize: 22 }} />
        </Box>
      </CardActions>
    </Card>
  );
}
