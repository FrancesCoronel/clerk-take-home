import React, { useState } from "react";

// Define the Props interface to specify the component's prop types
interface Props {
  backgroundColor: string; // The current background color
  setBackgroundColor: (color: string) => void; // A function to update the background color
}

/**
 * Renders an input field for selecting a background color for a card
 * @param backgroundColor The current background color passed as a prop
 * @param setBackgroundColor A function passed as a prop to update the background color
 */
const BackgroundColorInput = ({
  backgroundColor, // The current background color received from props
  setBackgroundColor // A function to update the background color received from props
}: Props) => {
  // State to track whether the input field is focused or not
  const [isFocused, setIsFocused] = useState(false);

  // This function is called when the input field value changes
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setBackgroundColor(event.target.value); // Update the background color with the new value using the provided function
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex flex-col md:flex-row items-center gap-3 lg:gap-6 text-center">
        <label htmlFor="background-color-input" className="text-2xl font-bold">
          Card background color:
        </label>
        {/* Input field to select the background color */}
        <input
          type="color"
          id="background-color-input"
          name="background-color-input"
          value={backgroundColor} // The current background color to be displayed in the input field
          className={`w-48 h-12 p-1 cursor-crosshair ${
            isFocused ? "ring-2 ring-primary" : ""
          }`}
          onChange={handleInputChange} // Call the handleInputChange function when the input value changes
          onFocus={() => setIsFocused(true)} // Set isFocused state to true when the input field is focused
          onBlur={() => setIsFocused(false)} // Set isFocused state to false when the input field loses focus
          aria-label="Select a background color for the card"
        />
        {/* Display the current background color */}
        <p className="text-lg font-medium">{backgroundColor}</p>
      </div>
    </div>
  );
};

export default BackgroundColorInput;
