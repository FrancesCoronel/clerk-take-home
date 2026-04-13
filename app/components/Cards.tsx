import Card from "@/app/components/Card";
import { Profile, ProfileResults } from "@/app/hooks/useLoadProfiles";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Props {
  profiles: ProfileResults; // An object containing profile data and loading state
  backgroundColor: string; // The background color for the cards
  pageNumber: number; // The current page number
  setPageNumber: (pageNumber: number) => void; // A function to update the page number
}

/**
 * Renders grid of cards and pagination buttons
 * @param profiles An object containing profile data and loading state
 * @param backgroundColor The background color for the cards
 * @param pageNumber The current page number
 * @param setPageNumber A function to update the page number
 */
const Cards = ({
  profiles, // ProfileResults object containing profile data and loading state
  backgroundColor, // Background color for the cards
  pageNumber, // Current page number
  setPageNumber // Function to update the page number
}: Props) => {
  // Determine the disabled state and styles for the previous button
  const previousButtonDisabled =
    pageNumber === 0
      ? "bg-gray-300 text-white cursor-not-allowed" // Apply disabled styles when on the first page
      : "bg-primary hover:bg-secondary text-white"; // Apply active styles when not on the first page

  return (
    <>
      <div className="transition-transform">
        {/* Grid to display the profile cards */}
        <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {/* Iterate through the profiles and display each as a Card component */}
          {profiles.loaded &&
            profiles.data.map((profile: Profile, index: number) => (
              <Card
                key={index} // Use the index as the key for Card components
                profile={profile} // Pass the profile data as a prop to Card component
                backgroundColor={backgroundColor} // Pass the background color as a prop to Card component
              />
            ))}
        </section>
        {/* Buttons to navigate between pages */}
        <div className="flex flex-col sm:flex-row justify-between mt-4">
          {/* Previous button */}
          <button
            className={`w-full sm:w-auto px-3 py-2 font-bold font-display rounded-lg ${previousButtonDisabled}`}
            onClick={() => setPageNumber(pageNumber - 1)} // Call the function to update the page number when clicking previous
            disabled={pageNumber === 0} // Disable the button when on the first page
          >
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />{" "}
            {/* Display the left arrow icon */}
            Previous Profiles
          </button>
          {/* Next button */}
          <button
            className="w-full sm:w-auto mt-4 sm:mt-0 ml-0 sm:ml-4 px-3 py-2 font-bold font-display rounded-lg text-white bg-primary hover:bg-secondary"
            onClick={() => setPageNumber(pageNumber + 1)} // Call the function to update the page number when clicking next
          >
            Next Profiles
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />{" "}
            {/* Display the right arrow icon */}
          </button>
        </div>
      </div>
    </>
  );
};

export default Cards;
