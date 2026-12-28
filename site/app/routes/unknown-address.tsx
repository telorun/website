import { data } from "react-router";

import NotFound, { meta } from "./not-found.tsx";

export { meta };
export const loader = () => data(null, { status: 404 });
export default NotFound;
