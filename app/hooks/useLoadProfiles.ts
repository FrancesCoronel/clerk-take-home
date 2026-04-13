import { useEffect, useState } from "react";

// Create an interface for the data structure of a single user profile
interface Profile {
  name: {
    first: string;
    last: string;
  };
  email: string;
  phone: string;
  picture: {
    large: string;
  };
  location: {
    city: string;
    state: string;
  };
}

// Create an interface for the result of the profile fetching operation
export interface ProfileResults {
  data: Profile[]; // An array containing the fetched profiles
  loaded: boolean; // A boolean flag indicating whether the data has been loaded
}

// Function to fetch a random set of user profiles from randomuser.me API
const fetchProfiles = async (pageNumber: number, numResults: number = 3) => {
  const res = await fetch(
    `https://randomuser.me/api/?results=${numResults}&page=${pageNumber}`
  );
  const { results } = await res.json();
  return results as Profile[]; // Return the fetched profiles as an array of Profile objects
};

// Custom hook to load user profiles based on the provided page number
const useLoadProfiles = (pageNumber: number = 0): ProfileResults => {
  const [data, setData] = useState<Array<Profile>>([]); // State to store the fetched profiles
  const [loaded, setLoaded] = useState(false); // State to track if the data has been loaded

  // useEffect hook to fetch profiles whenever the pageNumber changes
  useEffect(() => {
    const setProfilesAsync = async () => {
      setLoaded(false); // Set loaded state to false while fetching profiles
      const profiles = await fetchProfiles(pageNumber); // Fetch profiles using the provided page number
      setData(profiles); // Set the fetched profiles to the data state
      setLoaded(true); // Set loaded state to true after fetching profiles
    };

    setProfilesAsync();
  }, [pageNumber]); // Execute this effect whenever the pageNumber changes

  // Return an object containing the fetched data and the loaded state
  return { data, loaded };
};

export { useLoadProfiles }; // Export the custom hook
export type { Profile }; // Export the Profile interface for external use
