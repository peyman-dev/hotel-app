import React from "react";
import Hero from "./hero";
import Badges from "./badges";
import Benefits from "./benefits/";
import Portfolios from "./portfolios/index";
import Banners from "./banners";
import Comments from "./comments";
import Articles from "./articles";

export default function Main() {
  return (
    <main>
      <Hero />
      <Badges />
      <Benefits />
      <Portfolios />
      <Banners />
      <Comments />
      <Articles />
    </main>
  );
}
