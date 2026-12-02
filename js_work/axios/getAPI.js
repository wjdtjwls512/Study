import axios from "axios";

async function getData() {
  try {
    const res = await axios.get("https://reqres.in/api/users");
    console.log(res.data.data);
  } catch (error) {
    console.log(error);
  }
}

getData();
