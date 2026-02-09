import { signInWithPopup } from "firebase/auth";
import { auth , facebookProvider } from "../firebase/firebase";

export const loginWithFacebook = async () => {
  try {
    const result = await signInWithPopup(auth, facebookProvider);
    const user = result.user;
    console.log("User Info:", user);

    // Facebook Access Token (optional for Graph API calls)
    const credential = facebookProvider.credentialFromResult(result);
    const token = credential.accessToken;
    console.log("Facebook Token:", token);

  } catch (error) {
    console.error("Facebook Login Error:", error);
  }
};
