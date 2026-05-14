import { useEffect, useState } from "react";
import axios from "axios";

import {
  FiChevronRight,
  FiUsers,
  FiSettings,
  FiHelpCircle,
  FiBookOpen,
  FiLogOut
} from "react-icons/fi";

function Profile({ userData, setShowProfile }) {

  const [profileData, setProfileData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchProfile = async () => {
      try {

        const response = await axios.get(
          "http://13.51.197.207:5050/api/profile"
        );

        setProfileData(response.data);

      } catch (error) {
        console.log("Profile Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();

  }, []);

  if (loading) {
    return (
      <div className="text-white p-5">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-[#1e1e1e] text-white p-5 rounded-lg w-full">

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">Profile</h2>

        <button
          onClick={() => setShowProfile(false)}
          className="text-red-400"
        >
          X
        </button>
      </div>

      <div className="space-y-4">

        <div className="border-b border-gray-700 pb-3">
          <h3 className="text-lg font-semibold">
            Name
          </h3>

          <p>
            {profileData.name || userData?.name || "No Name"}
          </p>
        </div>

        <div className="border-b border-gray-700 pb-3">
          <h3 className="text-lg font-semibold">
            Email
          </h3>

          <p>
            {profileData.email || userData?.email || "No Email"}
          </p>
        </div>

        <div className="border-b border-gray-700 pb-3">
          <h3 className="text-lg font-semibold">
            Role
          </h3>

          <p>
            {profileData.role || "User"}
          </p>
        </div>

      </div>

      <div className="mt-6 space-y-3">

        <button className="flex items-center gap-2 hover:text-blue-400">
          <FiUsers />
          Team
          <FiChevronRight />
        </button>

        <button className="flex items-center gap-2 hover:text-blue-400">
          <FiSettings />
          Settings
          <FiChevronRight />
        </button>

        <button className="flex items-center gap-2 hover:text-blue-400">
          <FiHelpCircle />
          Help
          <FiChevronRight />
        </button>

        <button className="flex items-center gap-2 hover:text-blue-400">
          <FiBookOpen />
          Documentation
          <FiChevronRight />
        </button>

        <button className="flex items-center gap-2 text-red-400 hover:text-red-500">
          <FiLogOut />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;
