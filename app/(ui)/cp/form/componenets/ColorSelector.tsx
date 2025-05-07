import { useState, useRef } from "react";
import { Controller } from "react-hook-form";
import { Popover, Paper, Button, Typography } from "@mui/material";
import { HexColorPicker } from "react-colorful";

interface Props {
  name: string;
  control: any;
  label?: string;
  error?: string;
}

export const ColorSelector = ({ name, control, label, error }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => (
        <>
          <Paper variant="outlined" className="p-3 flex flex-col gap-2">
            {label && (
              <Typography className="text-sm text-gray-700">{label}</Typography>
            )}

            <div className="flex items-center gap-4">
              <div
                className="w-8 h-8 rounded border shadow-inner"
                style={{ backgroundColor: value || "#ffffff" }}
              ></div>

              <Button variant="outlined" size="small" onClick={handleOpen}>
                {value ? "Change Color" : "Pick Color"}
              </Button>
            </div>

            {error && <p className="text-red-500 text-xs">{error}</p>}

            <Popover
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left"
              }}
            >
              <div className="p-4">
                <HexColorPicker
                  color={value || "#ffffff"}
                  onChange={(color) => onChange(color)}
                />
              </div>
            </Popover>
          </Paper>
        </>
      )}
    />
  );
};
