import "./Footer.css";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
const Footer = () => (
  <footer className="footer">
    <p>© 2024 SRM University, Andhra Pradesh</p>
    <div className="social-links">
      <Link to={"https://srmap.edu.in/"} target="_blank">
        <Box
          component={"img"}
          src="https://cdn-icons-png.flaticon.com/512/5339/5339184.png"
          alt="Website"
          sx={{
            width: "30px",
          }}
        />
      </Link>
      <Link
        to={
          "https://www.facebook.com/profile.php?id=61558968743920&mibextid=ZbWKwL"
        }
        target="_blank"
      >
        <Box
          component={"img"}
          src="https://static.vecteezy.com/system/resources/previews/016/716/447/non_2x/facebook-icon-free-png.png"
          alt="Facebook"
          sx={{
            width: "30px",
          }}
        />
      </Link>
      <Link to={"http://twitter.com/SRMAP"} target="_blank">
        <Box
          component={"img"}
          src="https://cdn-icons-png.freepik.com/256/16167/16167329.png?semt=ais_hybrid"
          alt="Twitter"
          sx={{
            width: "30px",
          }}
        />
      </Link>
      <Link
        to={"https://www.linkedin.com/showcase/srmap-alumni/"}
        target="_blank"
      >
        <Box
          component={"img"}
          src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
          alt="LinkedIn"
          sx={{
            width: "30px",
          }}
        />
      </Link>
      <Link to={"https://youtube.com/c/SRMUniversityAP"} target="_blank">
        <Box
          component={"img"}
          src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
          alt="YouTube"
          sx={{
            width: "30px",
          }}
        />
      </Link>
      <Link
        to={"https://www.instagram.com/srmap_alumni_relations/"}
        target="_blank"
      >
        <Box
          component={"img"}
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/2048px-Instagram_icon.png"
          alt="Instagram"
          sx={{
            width: "30px",
          }}
        />
      </Link>
    </div>
  </footer>
);

export default Footer;
