import axios from "axios";

async function getDatas() {
  try {
    const res = await axios.get("https://reqres.in/api/users");
    console.log(res.data.data);
  } catch (error) {
    console.log(error);
  }
}

getDatas();
