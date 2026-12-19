import { createPublisher } from "./shared/firebase.js";

export const firebase = createPublisher("techpulse", import.meta.env);

