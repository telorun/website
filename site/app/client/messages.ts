// The words of the scripts, which the page carries in its language (`client.json` and `app.json` of
// `messages/<language>/`).
import type app from "../../messages/en/app.json";
import type client from "../../messages/en/client.json";
import { format, type Values } from "../i18n/format.ts";

type Messages = typeof client & typeof app;

const messages = JSON.parse(document.getElementById("client-messages")!.textContent!) as Messages;

export const message = (key: keyof Messages, values: Values = {}): string => format(messages[key], values, document.documentElement.lang);
