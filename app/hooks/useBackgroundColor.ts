import Cookies from "js-cookie";
import { useEffect, useState } from "react";

/**
 * Custom hook to manage the background color state and save it in cookies.
 * @returns An object containing the loaded state, background color, and a function to set the background color.
 */
const useBackgroundColor = () => {
  const defaultColor = "#6C47FF"; // Default background color if not set in cookies
  const [bgColor, setBgColor] = useState(defaultColor); // State to hold the current background color
  const [loaded, setLoaded] = useState(false); // State to track if the initial color is loaded

  // useEffect hook to initialize the background color from cookies when the component mounts
  useEffect(() => {
    const initializeColor = async () => {
      setLoaded(false); // Set loaded state to false while fetching the initial color
      const initialColor = Cookies.get("backgroundColor"); // Get the background color from cookies
      setBgColor(initialColor ?? defaultColor); // If the color is not in cookies, use the default color
      setLoaded(true); // Set loaded state to true after fetching the initial color
    };

    initializeColor();
  }, []); // Run this effect only once when the component mounts

  // Function to set the background color and save it in cookies
  const setBackgroundColor = (newColor: string) => {
    setBgColor(newColor); // Update the background color state
    Cookies.set("backgroundColor", newColor); // Save the new color in cookies
  };

  // Return an object with the loaded state, current background color, and the function to set the background color
  return {
    loaded, // Indicates whether the initial color has been fetched from cookies
    backgroundColor: bgColor, // The current background color
    setBackgroundColor // Function to update the background color and save it in cookies
  };
};

export { useBackgroundColor };
