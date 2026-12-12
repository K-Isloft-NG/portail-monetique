import { redirect } from "next/navigation";

export default function Home() {
  // La page de connexion est le point d'entrée commun aux trois profils.
  redirect("/login");
}
