import React from "react";
import UserContext from "../context/UserContext.";
import { useContext } from "react";
const Profile = () => {
  const { user } = useContext(UserContext);

  if (!user) return;

  return (
    <>
      <h2 className="text-white">Profile</h2>
      <h1 className="text-white">User : {user.username}</h1>
    </>
  );
};

export default Profile;
