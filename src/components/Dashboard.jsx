import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Category from "./Category";
import { setCategories } from "../store/widgetsSlice";
import data from "../data.json";

const Dashboard = () => {
  const categories = useSelector(state => state.widgets.categories);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setCategories(data.categories));
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Dashboard</h1>
      {categories.map(category => (
        <Category key={category.id} category={category} />
      ))}
    </div>
  );
};

export default Dashboard;
