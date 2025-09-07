import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: []
};

const widgetsSlice = createSlice({
  name: "widgets",
  initialState,
  reducers: {
    setCategories(state, action) {
      state.categories = action.payload;
    },
    addWidget(state, action) {
      const { categoryId, widget } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) category.widgets.push(widget);
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(w => w.id !== widgetId);
      }
    }
  }
});

export const { setCategories, addWidget, removeWidget } = widgetsSlice.actions;
export default widgetsSlice.reducer;
