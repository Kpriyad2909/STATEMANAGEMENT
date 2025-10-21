import React from "react";
import Header from "../components/Header";
import ItemForm from "../components/ItemForm";
import ItemFilter from "../components/ItemFilter";
import ItemList from "../components/ItemList";

const HomePage = () => {
  return (
    <div>
      <Header />
      <ItemForm />
      <ItemFilter />
      <ItemList />
    </div>
  );
};

export default HomePage;
