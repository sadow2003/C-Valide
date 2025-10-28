/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as certification from "../certification.js";
import type * as competence from "../competence.js";
import type * as designs from "../designs.js";
import type * as experience from "../experience.js";
import type * as formation from "../formation.js";
import type * as functions from "../functions.js";
import type * as project from "../project.js";
import type * as templates from "../templates.js";
import type * as userDetails from "../userDetails.js";
import type * as users from "../users.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  certification: typeof certification;
  competence: typeof competence;
  designs: typeof designs;
  experience: typeof experience;
  formation: typeof formation;
  functions: typeof functions;
  project: typeof project;
  templates: typeof templates;
  userDetails: typeof userDetails;
  users: typeof users;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
