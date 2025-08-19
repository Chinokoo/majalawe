import React from "react";

const NavBar = ({
  theme,
  setTheme,
}: {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}) => {
  return (
    <div className="top-0 z-20 sticky flex justify-between items-center bg-white/50 dark:bg-gray-900/70 backdrop-blur-xl px-4 sm:px-12 lg:px-24 xl:px-40 py-4 font-medium">
      {theme === "dark" ? (
        <button onClick={() => setTheme("light")}>Light</button>
      ) : (
        <button onClick={() => setTheme("dark")}>Dark</button>
      )}
    </div>
  );
};

export default NavBar;
