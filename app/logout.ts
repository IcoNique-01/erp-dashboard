import axios from "axios";

export default async function LogoutFunc() {
  try {
    await axios.post(`/api/logout`);
  } catch (error) {
    console.log("logout error: ", error);
  } finally {
    window.location.href = "/";
  }
}
