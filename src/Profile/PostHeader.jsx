import { Avatar, CardHeader, IconButton } from "@mui/material";
import { red } from "@mui/material/colors";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const PostHeader = ({ userName, createdAt }) => {
  // Provide default values if props are undefined
  const displayName = userName || "Unknown User";
  const displayDate = createdAt || "";
  
  return (
    <CardHeader
      sx={{
        ".MuiCardHeader-subheader": {
          color: "white",
        },
        color: "white",
      }}
      avatar={
        <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
          {displayName.charAt(0).toUpperCase()}
        </Avatar>
      }
      action={
        <IconButton aria-label="settings">
          <MoreHorizIcon className="text-white"></MoreHorizIcon>
        </IconButton>
      }
      title={displayName}
      subheader={displayDate}
    />
  );
};
export default PostHeader;
