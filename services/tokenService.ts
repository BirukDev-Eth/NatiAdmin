const PASSWORD_RESET_API_URL = "https://nati-production.up.railway.app/api/password-reset/";

const getAuthHeader = () => ({
  Authorization: `Token ${localStorage.getItem("token") || ""}`,
  "Content-Type": "application/json",
});

// -------------------------
// Request password reset token
// -------------------------
export const requestPasswordReset = async (email: string) => {
    console.log(email)
  const res = await fetch(`${PASSWORD_RESET_API_URL}request/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // no auth needed
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const error = await res.json();
console.log(error?.email || "Failed to request password reset");
  }

  return res.json(); // { message: "...", token: "..." }
};

// -------------------------
// Confirm password reset
// -------------------------
export const confirmPasswordReset = async (
  email: string,
  token: string,
  newPassword: string
) => {
  const res = await fetch(`${PASSWORD_RESET_API_URL}confirm/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // no auth needed
    body: JSON.stringify({ email, token, new_password: newPassword }),
  });

  if (!res.ok) {
    const error = await res.json();
    console.log(error)
  }

  return res.json(); // { message: "Password reset successful" }
};
