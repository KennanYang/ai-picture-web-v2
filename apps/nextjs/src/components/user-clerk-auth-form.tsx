"use client";

import * as React from "react";
import { redirect } from "next/navigation";
import { SignIn, SignUp, useUser } from "@clerk/nextjs";

import { cn } from "@saasfly/ui";

type Dictionary = Record<string, string>;

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  lang: string;
  dict?: Dictionary;
  disabled?: boolean;
  isSignUp?: boolean;
}

export function UserClerkAuthForm({
  className,
  lang,
  isSignUp = false,
  ...props
}: UserAuthFormProps) {
  const { user, isSignedIn } = useUser()

  // 只有在用户确实已经登录并且有用户信息时才重定向
  if (user && isSignedIn) {
    redirect(`/${lang}`)
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      {isSignUp ? (
        <SignUp fallbackRedirectUrl={`/${lang}`} />
      ) : (
        <SignIn withSignUp={false} fallbackRedirectUrl={`/${lang}`} />
      )}
    </div>
  );
}
