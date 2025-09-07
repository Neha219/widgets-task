import { useDispatch } from "react-redux";
import { removeWidget } from "../store/widgetsSlice";

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();

  return (
    <div style={{
      border: "1px solid #888",
      borderRadius: "5px",
      margin: "5px",
      padding: "10px",
      width: "150px"
    }}>
      <h3>{widget.name}</h3>
      <p>{widget.text}</p>
      <button onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}>
        ❌ Remove
      </button>
    </div>
  );
};

export default Widget;
