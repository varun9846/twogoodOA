import { useState, useRef } from "react";
import { Controller } from "react-hook-form";
import { Popover, Paper, Button, Typography } from "@mui/material";
import { HexColorPicker } from "react-colorful";
import { Icon } from "@iconify/react/dist/iconify.js";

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
          <Paper
            variant="elevation"
            elevation={3}
            className="flex-1 p-3 flex flex-col gap-2"
          >
            <div className="flex flex-row items-center justify-between">
              <div className="text-sm">{label && <label>{label}</label>}</div>
              <div>
                <Button
                  startIcon={<Icon icon="ic:baseline-color-lens" />}
                  variant="text"
                  size="small"
                  onClick={handleOpen}
                >
                  {value ? "Change Color" : "Pick Color"}
                </Button>
              </div>
            </div>

            <div className="flex items-center">
              <div
                className="flex-1 h-20 rounded"
                style={{ backgroundColor: value || "#ffffff" }}
              ></div>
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
