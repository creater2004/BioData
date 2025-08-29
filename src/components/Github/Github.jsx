import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  {
    /*Fisrt method of fetching data*/
  }
  // const [data, setdata] = useState([]);
  // useEffect(() => {
  //   fetch("https://api.github.com/users/creater2004")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setdata(data);
  //     });
  // }, []);
  return (
    <div className="text-center w-full mt-2 bg-gray-500 text-white text-3xl p-4 flex justify-between ">
      <div className="p-15">
        Github Follower :{data.followers} <br />
        Repositery : {data.public_repos}
      </div>
      <div>
        <img
          className="w-60 rounded-2xl "
          src={data.avatar_url}
          alt="github image"
        />
      </div>
    </div>
  );
}

export default Github;

// second method of fetching data
export const gitHubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/creater2004");
  return response.json();
};
