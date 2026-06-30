import React from "react";

function FactorySelector({
  selectedFactory,
  setSelectedFactory
}) {

  return (
    <div
      style={{
        padding: "10px",
        background: "#1f2937"
      }}
    >

      <select
        value={selectedFactory}
        onChange={(e) =>
          setSelectedFactory(
            e.target.value
          )
        }

        style={{
          width: "100%",
          padding: "10px"
        }}
      >

        <option value="All">
          All Factories
        </option>

        <option value="Factory A">
          Factory A
        </option>

        <option value="Factory B">
          Factory B
        </option>

      </select>

    </div>
  );
}

export default FactorySelector;