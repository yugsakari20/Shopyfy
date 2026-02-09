import Cookies from "js-cookie";
import toast from "react-hot-toast";

const CheckLogin = (navigate, action) => {
  try {
    const userCookie = Cookies.get("user");

    if (!userCookie) {
      toast.error(`Please log in to add items to your ${action}.`)
      // alert("Please log in to add items to your cart.");
      navigate("/signin");
      return;
    }
    const user = JSON.parse(userCookie);
    return user;
  } catch (err) {
    console.log(err);
  }
};

export default CheckLogin;
