import { Hexagon } from "lucide-react";
export const Logo = ({ onClick }) => (
  <Hexagon
    className="size-6 text-primary hover:cursor-pointer  animate-pulse "
    onClick={onClick}
  />
);
