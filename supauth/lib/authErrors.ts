import { AuthError } from "@supabase/supabase-js";

// Turns Supabase / network errors into short messages a user can act on.
export function friendlyAuthError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error ?? "");
  const code = error instanceof AuthError ? error.code : undefined;
  const name = error instanceof Error ? error.name : "";

  if (
    name === "AuthRetryableFetchError" ||
    /network request failed|failed to fetch|network error|timed? ?out/i.test(message)
  ) {
    return "Can't reach the server. Check your internet connection and try again.";
  }

  switch (code) {
    case "invalid_credentials":
      return "Incorrect email or password.";
    case "email_not_confirmed":
      return "Please confirm your email address first. Check your inbox for the link.";
    case "weak_password":
      return "That password is too weak. Use at least 8 characters with a mix of letters and numbers.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try signing in instead.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Too many attempts. Please wait a minute and try again.";
  }

  if (/invalid login credentials/i.test(message)) return "Incorrect email or password.";
  if (/password/i.test(message) && /weak|short|at least/i.test(message)) {
    return "That password is too weak. Use at least 8 characters with a mix of letters and numbers.";
  }

  return message || "Something went wrong. Please try again.";
}
