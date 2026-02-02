import MyCard from "@/components/MyCard";
import React from "react";

function page() {
  return (
    <div className="bg-blue-950 text-white min-h-screen">
      {/* Section 1 */}
      <div className="gap-10 grid grid-cols-3 ">
        <MyCard
          icon={"Icon 1"}
          title={"title 1"}
          description={"description 1"}
          subTitle={"Sub title 1"}
        />
        <MyCard
          icon={"Icon 2"}
          title={"title 2"}
          description={"description 2"}
          subTitle={"Sub title 2"}
        />
        <MyCard
          icon={"Icon 3"}
          title={"title 3"}
          description={"description 3"}
          subTitle={"Sub title 3"}
        />

        {/* <div className="bg-white text-black">
          <h2>ICON2</h2>
          <h1>Title</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias
            labore pariatur dolorum tempore beatae accusamus officia quae ea,
            saepe dolor consectetur aut, dicta a quasi totam? Repellat tempora
            culpa iure!
          </p>
          <h4>sub title</h4>
        </div>
        <div className="bg-white text-black">
          <h2>ICON3</h2>
          <h1>Title</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias
            labore pariatur dolorum tempore beatae accusamus officia quae ea,
            saepe dolor consectetur aut, dicta a quasi totam? Repellat tempora
            culpa iure!
          </p>
          <h4>sub title</h4>
        </div> */}
      </div>
    </div>
  );
}

export default page;
