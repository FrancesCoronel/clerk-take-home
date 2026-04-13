"use client";

// Component imports
import BackgroundColorInput from "@/app/components/BackgroundColorInput";
import Cards from "@/app/components/Cards";
import Footer from "@/app/components/Footer";
import LoadingSpinner from "@/app/components/LoadingSpinner";

// Hook imports
import { useBackgroundColor } from "@/app/hooks/useBackgroundColor";
import { useLoadProfiles } from "@/app/hooks/useLoadProfiles";
import { useState } from "react";

const Home = () => {
  // State for controlling pagination
  const [pageNumber, setPageNumber] = useState(0);

  // Fetch profiles based on page number
  const profiles = useLoadProfiles(pageNumber);

  // Fetch and control background color
  const backgroundColor = useBackgroundColor();

  // Determine if all required data has loaded for the page
  const pageLoaded = profiles.loaded && backgroundColor.loaded;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 lg:gap-12 p-12 lg:p-24 transition-all">
      {/* Display a header section */}
      <header className="flex flex-col items-center justify-center">
        <h1
          className="text-6xl font-bold text-center font-display text-primary"
          tabIndex={0}
          aria-label="My Clerks"
        >
          My Clerks
        </h1>
      </header>

      {/* Conditional rendering: Show loading spinner if data is not yet loaded, else show content */}
      {!pageLoaded ? (
        <LoadingSpinner />
      ) : (
        <>
          {/* Allow user to set background color */}
          <BackgroundColorInput
            backgroundColor={backgroundColor.backgroundColor}
            setBackgroundColor={backgroundColor.setBackgroundColor}
          />

          {/* Display list of profiles */}
          <Cards
            profiles={profiles}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            backgroundColor={backgroundColor.backgroundColor}
          />

          {/* Footer section with credits */}
          <Footer />
        </>
      )}
    </main>
  );
};

export default Home;
