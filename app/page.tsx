"use server";

import dynamic from "next/dynamic";
import { redirect } from "next/navigation";
import useGetServerSession from "shared/hooks/useGetSessionServer";
const FilesPage = dynamic(() => import("app/files/page"));

export default async function MainPage() {
  const session = await useGetServerSession();
  if (!session) {
    redirect("/auth");
  }
  return <FilesPage />;
}
