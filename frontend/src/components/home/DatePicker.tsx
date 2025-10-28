import TextField from "@mui/material/TextField";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface Props {
  onDateChange: (isoDate: string | null) => void;
  initialDate?: string | null;
  value?: Dayjs | null;
  onBlur?: () => void;
}

const TaskDatePicker = ({
  onDateChange,
  initialDate = null,
  value,
  onBlur,
}: Props) => {
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(
    value ?? (initialDate ? dayjs(initialDate) : null)
  );
  const { t } = useTranslation();

  const handleDateChange = (date: Dayjs | null) => {
    setSelectedDate(date);
    onDateChange(date ? date.toISOString() : null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={t("Select Date")}
        value={selectedDate}
        onChange={handleDateChange}
        // @ts-ignore legacy API kept for compatibility
        renderInput={(params) => <TextField {...params} onBlur={onBlur} />}
      />
    </LocalizationProvider>
  );
};

export default TaskDatePicker;
