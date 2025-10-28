import TextField from "@mui/material/TextField";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";
import { DatePickerProps } from "./types";

const TaskDatePicker = ({
  onDateChange,
  initialDate = null,
  value,
  onBlur,
}: DatePickerProps) => {
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(
    value ?? (initialDate ? dayjs(initialDate) : null)
  );

  const handleDateChange = (date: Dayjs | null) => {
    setSelectedDate(date);
    onDateChange(date ? date.toISOString() : null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Select Date"
        value={selectedDate}
        onChange={handleDateChange}
        // @ts-ignore legacy API kept for compatibility
        renderInput={(params) => <TextField {...params} onBlur={onBlur} />}
      />
    </LocalizationProvider>
  );
};

export default TaskDatePicker;
