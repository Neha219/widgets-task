import { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../store/widgetsSlice";
import Widget from "./Widget";

const Category = ({ category }) => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!name || !text) return;
    dispatch(addWidget({
      categoryId: category.id,
      widget: { id: Date.now(), name, text }
    }));
    setName("");
    setText("");
  };

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h2>{category.name}</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {category.widgets.map(widget => (
          <Widget key={widget.id} widget={widget} categoryId={category.id} />
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>
        <input
          placeholder="Widget Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Widget Text"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button onClick={handleAdd}>+ Add Widget</button>
      </div>
    </div>
  );
};

export default Category;
