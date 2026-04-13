import { Profile } from "@/app/hooks/useLoadProfiles";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Props {
  profile: Profile; // The profile data to be displayed in the card
  backgroundColor: string; // The background color of the card received as a prop
}

/**
 * Show a card with the profile data
 * @param profile The profile data to be displayed in the card
 * @param backgroundColor The background color of the card received as a prop
 */
const Card = ({ profile, backgroundColor }: Props) => {
  // Extract relevant data from the profile object
  const { email, phone } = profile;
  const name = `${profile.name.first} ${profile.name.last}`;
  const picture = profile.picture.large;
  const location = `${profile.location.city}, ${profile.location.state}`;

  // State to hold the text and icon colors based on the background color
  const [textColor, setTextColor] = useState<string>("text-black");
  const [iconColor, setIconColor] = useState<string>("text-primary");

  // useEffect hook to calculate the luminance of the background color and set the text and icon colors accordingly
  useEffect(() => {
    // Calculate the luminance of the background color using weighted values for red, green, and blue channels
    const luminance =
      0.299 * parseInt(backgroundColor.slice(1, 3), 16) +
      0.587 * parseInt(backgroundColor.slice(3, 5), 16) +
      0.114 * parseInt(backgroundColor.slice(5, 7), 16);

    // Set the text and icon colors based on the luminance
    if (luminance > 128) {
      setTextColor("text-gray-700"); // Use darker text color for lighter backgrounds
      setIconColor("text-primary"); // Use the primary color for the icons on lighter backgrounds
    } else {
      setTextColor("text-white"); // Use lighter text color for darker backgrounds
      setIconColor("text-gray-300"); // Use a lighter shade of gray for the icons on darker backgrounds
    }
  }, [backgroundColor]); // Trigger the effect whenever the backgroundColor prop changes

  return (
    <div
      className="rounded overflow-hidden shadow-lg w-50 p-6 focus:outline-none focus:ring-2 focus:ring-primary"
      style={{ backgroundColor }} // Apply the provided background color to the card
      role="region"
      aria-label={`Profile card for ${name}`}
      tabIndex={0} // Make the card focusable for accessibility
    >
      <Image
        className="w-[80px] h-[80px] rounded-full mb-4"
        width={80}
        height={80}
        src={picture}
        sizes="(min-width: 640px) 40px, 80px"
        alt={`Profile image of ${name}`}
      />
      <div
        className={`${textColor} font-bold text-xl mb-2 font-display truncate`}
        role="heading"
        aria-level={2}
      >
        {name}
      </div>
      <div className="flex items-center mb-2">
        <FontAwesomeIcon icon={faEnvelope} className={`${iconColor} mr-2`} />{" "}
        {/* Display the email icon */}
        <p
          className={`${textColor} text-base whitespace-normal break-all`}
          role="text"
        >
          {email}
        </p>
      </div>
      <div className="flex items-center mb-2">
        <FontAwesomeIcon icon={faPhone} className={`${iconColor} mr-2`} />{" "}
        {/* Display the phone icon */}
        <p className={`${textColor} text-base truncate`} role="text">
          {phone}
        </p>
      </div>
      <div className="mt-4">
        <span
          className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2"
          role="text"
        >
          {location}
        </span>
      </div>
    </div>
  );
};

export default Card;
