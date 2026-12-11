import { useNavigate } from "react-router-dom";
import { tokens } from "../constants/Tokens";
export default function Logo({ size = 30 }) {
  const navigate = useNavigate();
  return (
    <span
      onClick={() => navigate("/")}
      style={{
        fontWeight: tokens.weight.extrabold,
        fontSize: size,
        color: tokens.color.textBase,
        letterSpacing: "-0.02em",
        flexShrink: 0,
        userSelect: "none",
        cursor: "pointer",
      }}
    >
      P<span style={{ color: tokens.color.primary }}>Uml</span>
    </span>
  );
}
