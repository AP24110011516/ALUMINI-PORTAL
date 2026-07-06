function isLoginSuccessful() {
  // Get the state from localStorage
  const authState = localStorage.getItem("auth-storage"); // Use the same key as used in the Zustand store

  if (authState) {
    const parsedState = JSON.parse(authState); // Parse the JSON string

    // Check if the message is "Login successful"
    if (parsedState.state?.user?.message === "Login successful") {
      return true;
    }
  }
  
  return false; // Return false if the message is not "Login successful" or if there's no auth state
}

export { isLoginSuccessful };