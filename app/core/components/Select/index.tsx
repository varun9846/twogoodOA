import React from "react";
import Select from "react-select";
import useColorMode from "../../hooks/useColorMode";

export default (props) => {
  const {
    onChange,
    options,
    value,
    closeMenuOnSelect = true,
    ...otherProps
  } = props;
  const [colorMode, setColorMode] = useColorMode();

  return (
    <div>
      <Select
        value={value}
        onChange={onChange}
        options={options}
        closeMenuOnSelect={closeMenuOnSelect}
        classNames={{
          menu: (state) => {
            return colorMode == "dark" ? "bg-black" : "bg-white";
          },
        }}
        styles={{
          menuPortal: (base) => ({
            ...base,
            zIndex: 1000, // adjusting z-index
            backgroundColor: "white", // changing background color
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)", //  adding a shadow
          }),
        }}
        menuPosition="fixed"
        theme={(theme) => {
          if (colorMode == "dark") {
            return {
              ...theme,
              width: "100%",
              borderRadius: 0,
              colors: {
                ...theme.colors,
                primary25: "grey",
                primary: "white",
                neutral0: "lightBlack",
                neutral50: "white",
                neutral80: "white",
              },
            };
          } else {
            return {
              ...theme,
            };
          }
        }}
        {...otherProps}
      />
    </div>
  );
};
