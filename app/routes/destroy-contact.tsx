import { redirect } from "react-router";

import type { Route } from "./+types/destroy-contact";
import { deleteContact } from "../data";

export async function action({ params: { contactId = "" } }: Route.ActionArgs) {
  await deleteContact(contactId);
  return redirect("/");
}
