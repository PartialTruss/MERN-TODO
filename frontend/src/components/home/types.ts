import { Dayjs } from "dayjs";


export interface CheckboxProps {
    isChecked: boolean;
    changeStatus: (checked: boolean) => void;
    disabled?: boolean;
}

export interface DatePickerProps {
    onDateChange: (isoDate: string | null) => void;
    initialDate?: string | null;
    value?: Dayjs | null;
    onBlur?: () => void;
}

export interface Task {
    _id: string;
    title?: string;
    dueDate?: string | null;
    dueTime?: string | null;
    description?: string | null;
}

export interface EditTaskProps {
    task: Task | null;
    open: boolean;
    onCancel: () => void;
}


export interface TaskListProps {
    _id: string;
    title: string;
    completed: boolean;
    starred: boolean;
    archived?: boolean;
    dueDate?: string | null;
}


export interface StarredCheckBoxProps {
    isChecked: boolean;
    changeStatus: (checked: boolean) => void;
    disabled?: boolean;
}