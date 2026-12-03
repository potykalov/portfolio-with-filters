/* Toolbar (компонент без состояния): 
отвечает за отображение панели с кнопками-фильтрами. 
Получает список фильтров, информацию о выбранном фильтре 
и функцию для обработки клика. */

import "./Toolbar.css";

export default function Toolbar({ filters, selected, onSelectFilter }) {
  return (
    <div className="toolbar">
      {filters.map((filter) => (
        <button
          className={selected === filter ? "button button--selected" : "button"}
          type="button"
          key={filter}
          onClick={() => onSelectFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
