import { Avatar, Box, Card, Divider, InputBase, Stack, Typography } from "@mui/material";
import { EmojiEmotions, Image, VideoCameraBack, PersonAdd } from "@mui/icons-material";

export default function Share() {
  return (
    <Card sx={{ margin: 5, p: 2, borderRadius: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center" mb={2}>
        <Avatar src="https://mui.com/static/images/avatar/1.jpg" />
        <InputBase
          sx={{
            flex: 1,
            backgroundColor: "#f0f2f5",
            padding: "8px 20px",
            borderRadius: "20px",
          }}
          placeholder="بم تفكر يا Mario?"
        />
      </Stack>
      
      <Divider sx={{ my: 1 }} />
      
      <Stack direction="row" justifyContent="space-around" pt={1}>
        <Stack direction="row" spacing={1} sx={{ cursor: "pointer", alignItems: "center" }}>
          <VideoCameraBack color="error" />
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
            Live Video
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ cursor: "pointer", alignItems: "center" }}>
          <Image color="success" />
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
            Photo/Video
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ cursor: "pointer", alignItems: "center" }}>
          <EmojiEmotions color="warning" />
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
            Feeling/Activity
          </Typography>
        </Stack>
      </Stack>
    </Card>
  );
}