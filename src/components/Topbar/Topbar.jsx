import { AppBar, Avatar, Badge, Box, InputBase, Toolbar, Typography, styled } from "@mui/material";
import { Mail, Notifications, Search } from "@mui/icons-material";

// Custom styled components
const StyledToolbar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
});

const SearchContainer = styled("div")(({ theme }) => ({
  backgroundColor: "white",
  padding: "0 10px",
  borderRadius: theme.shape.borderRadius,
  width: "40%",
  display: "flex",
  alignItems: "center",
}));

const IconsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "20px",
}));

export default function Topbar() {
  return (
    <AppBar position="sticky" sx={{ bgcolor: "#1877f2" }}>
      <StyledToolbar>
        {/* Logo for desktop */}
        <Typography variant="h6" sx={{ display: { xs: "none", sm: "block" }, fontWeight: "bold" }}>
          Facebook
        </Typography>
        {/* Logo for mobile */}
        <Typography variant="h6" sx={{ display: { xs: "block", sm: "none" }, fontWeight: "bold" }}>
          f
        </Typography>

        <SearchContainer>
          <Search sx={{ color: "gray" }} />
          <InputBase placeholder="Search Facebook..." sx={{ width: "100%", color: "black", ml: 1 }} />
        </SearchContainer>

        <IconsContainer>
          <Badge badgeContent={4} color="error" sx={{ display: { xs: "none", sm: "block" } }}>
            <Mail />
          </Badge>
          <Badge badgeContent={2} color="error" sx={{ display: { xs: "none", sm: "block" } }}>
            <Notifications />
          </Badge>
          <Avatar sx={{ width: 30, height: 30 }} src="https://mui.com/static/images/avatar/1.jpg" />
        </IconsContainer>
      </StyledToolbar>
    </AppBar>
  );
}