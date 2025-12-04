import { Button } from "antd";
import { useDispatch } from "react-redux";
import { setFilter } from "../app/todoSlice";

const FilterButtons = () => {
  const dispatch = useDispatch();

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <Button onClick={() => dispatch(setFilter("all"))}>All</Button>
      <Button onClick={() => dispatch(setFilter("active"))}>Active</Button>
      <Button onClick={() => dispatch(setFilter("completed"))}>
        Completed
      </Button>
    </div>
  );
};

export default FilterButtons;
