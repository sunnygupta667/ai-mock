import { Container } from "./container";
import { LogoContainer } from "./logo-container";
import { NavigationRoutes } from "./navigation-routes";
import { ProfileContainer } from "./profile-container";
import { ToggleContainer } from "./toggle-container";
import { cn } from "@/lib/utils";
import { useAuth } from "@clerk/clerk-react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const { userId } = useAuth();

  return (
    <header
      className={cn(
        "w-full border-b shadow-md bg-white "
      )}
    >
      <Container>
        <div className="flex items-center justify-between w-full ">
          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <LogoContainer />
          </div>

          {/* Center: Navigation (visible on md+) */}
          <nav className="hidden md:flex items-center gap-6">
            <NavigationRoutes />
            {userId && (
              <NavLink
                to={"/generate"}
                className={({ isActive }) =>
                  cn(
                    "text-sm text-gray-600 hover:text-black transition",
                    isActive && "font-semibold text-black"
                  )
                }
              >
                Take An Interview
              </NavLink>
            )}
          </nav>

          {/* Right: Profile + Toggle */}
          <div className="flex items-center gap-4">
            <ProfileContainer />
            <div className="md:hidden">
              <ToggleContainer />
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
