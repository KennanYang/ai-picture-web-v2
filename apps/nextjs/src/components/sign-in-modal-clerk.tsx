"use client";

import React, { useState } from "react";
import Image from "next/image";
import { OAuthStrategy } from "@clerk/types";
import { useSignIn, useUser } from "@clerk/nextjs";

import { Button } from "@saasfly/ui/button";
import * as Icons from "@saasfly/ui/icons";

import { Modal } from "~/components/modal";
import { siteConfig } from "~/config/site";
import { useSigninModal } from "~/hooks/use-signin-modal";

export const SignInClerkModal = ({ dict }: { dict: Record<string, string> }) => {
  const signInModal = useSigninModal();
  const [signInClicked, setSignInClicked] = useState(false);
  const { signIn, isSignedIn } = useSignIn();
  const { user } = useUser();

  // 如果用户已登录，显示已登录状态
  if (isSignedIn && user) {
    return (
      <Modal showModal={signInModal.isOpen} setShowModal={signInModal.onClose}>
        <div className="w-full">
          <div className="flex flex-col items-center justify-center space-y-3 border-b border-neutral-200 dark:border-neutral-800 bg-background px-4 py-6 pt-8 text-center md:px-16">
            <a href={siteConfig.url}>
              <Image
                src="/images/avatars/saasfly-logo.svg"
                className="mx-auto"
                width="64"
                height="64"
                alt=""
              />
            </a>
            <h3 className="font-urban text-2xl font-bold">{dict.already_signed_in}</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400">
              {dict.already_signed_in_message}
            </p>
          </div>
          <div className="flex flex-col space-y-4 px-4 py-8 md:px-16">
            <Button
              variant="outline"
              onClick={() => {
                signInModal.onClose();
                window.location.href = '/';
              }}
            >
              返回首页
            </Button>
          </div>
        </div>
      </Modal>
    );
  }

  if (!signIn) {
    return null
  }

  const signInWith = (strategy: OAuthStrategy) => {
    // 检查是否已经登录，如果已登录则直接跳转到首页
    if (isSignedIn && user) {
      signInModal.onClose();
      window.location.href = '/';
      return Promise.resolve();
    }

    const protocol = window.location.protocol
    const host = window.location.host
    return signIn
      .authenticateWithRedirect({
        strategy,
        redirectUrl: '/sign-in/sso-callback',
        redirectUrlComplete: `${protocol}//${host}/`,
      })
      .then((res) => {
        console.log(res)
      })
      .catch((err: any) => {
        // See https://clerk.com/docs/custom-flows/error-handling
        // for more info on error handling
        console.log(err.errors)
        console.error(err, null, 2)
        // 重置按钮状态
        setSignInClicked(false);
      })
  }

  return (
    <Modal showModal={signInModal.isOpen} setShowModal={signInModal.onClose}>
      <div className="w-full">
        <div className="flex flex-col items-center justify-center space-y-3 border-b border-neutral-200 dark:border-neutral-800 bg-background px-4 py-6 pt-8 text-center md:px-16">
          <a href={siteConfig.url}>
            <Image
              src="/images/avatars/saasfly-logo.svg"
              className="mx-auto"
              width="64"
              height="64"
              alt=""
            />
          </a>
          <h3 className="font-urban text-2xl font-bold">{dict.signup}</h3>
          <p className="text-sm text-gray-500 dark:text-zinc-400">{dict.privacy}</p>
        </div>

        <div className="flex flex-col space-y-4 px-4 py-8 md:px-16">
          <Button
            variant="default"
            disabled={signInClicked || (isSignedIn && user)}
            onClick={() => {
              setSignInClicked(true);
              void signInWith('oauth_github')
                .then(() => {
                  setTimeout(() => {
                    signInModal.onClose();
                  }, 1000)
                })
                .finally(() => {
                  // 确保在所有情况下都重置按钮状态
                  setTimeout(() => {
                    setSignInClicked(false);
                  }, 1500);
                });
            }}
          >
            {signInClicked ? (
              <Icons.Spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Icons.GitHub className="mr-2 h-4 w-4" />
            )}{" "}
            {dict.signup_github}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
