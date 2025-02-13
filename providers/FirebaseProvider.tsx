"use client";
import React, { useEffect } from "react";
import { createFirebaseApp } from "@/utils/firebase";

const FirebaseProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    createFirebaseApp();
  }, []);

  return <>{children}</>;
};

export default FirebaseProvider;
