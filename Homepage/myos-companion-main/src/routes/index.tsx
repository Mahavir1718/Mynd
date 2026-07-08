import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Splash } from "@/components/splash";
import { HomeScreen } from "@/components/home-screen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyOS — Your Personal AI Operating System" },
      { name: "description", content: "MyOS is your AI-powered personal operating system. Stay organized, motivated, and in control with Jaggu, your panda companion." },
      { property: "og:title", content: "MyOS — Your Personal AI Operating System" },
      { property: "og:description", content: "AI companion for your life — finance, health, schedule and knowledge, all in one place." },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  return (
    <>
      {!ready && <Splash onDone={() => setReady(true)} />}
      <HomeScreen />
    </>
  );
}
