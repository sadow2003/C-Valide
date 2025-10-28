"use client";

import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import React, { useState, useEffect } from "react";
import { useUser } from "@stackframe/stack";
import { UserDetailContext } from "../context/UserDetailContext";

function Provider({ children }) {
  const user = useUser();

  const createNewUserMutation = useMutation(api.users.CreateNewUser);

  const [userDetail, setUserDetail] = useState(null);

  useEffect(() => {
    if (user) {
      CreateUser();
    }
  }, [user]);

  const CreateUser = async () => {
  const data = {
    name: user?.displayName || "Anonymous", // fallback value
    email: user?.primaryEmail || "",
    picture: user?.profileImageUrl || "",
  };

  const result = await createNewUserMutation(data);
  console.log(result);
  setUserDetail(result);
};

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
}

export default Provider;
