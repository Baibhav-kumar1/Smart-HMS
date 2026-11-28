"use client";

import React from "react";
import { ClerkProvider } from "@clerk/nextjs";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const clerkPubKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasValidClerkKey =
    clerkPubKey &&
    !clerkPubKey.includes("placeholder") &&
    clerkPubKey.startsWith("pk_");

  if (hasValidClerkKey) {
    return <ClerkProvider publishableKey={clerkPubKey}>{children}</ClerkProvider>;
  }

  // Graceful fallback when running in evaluation mode with placeholder keys
  return <>{children}</>;
}
