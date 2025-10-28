export interface AuthInputProps {
    label: string;
    placeholdertext?: string;
    input_type: string;
    icon?: string;
    value: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
    error?: string | false;
    name: string;
}

export interface AuthButtonProps {
    text: string;
    isdisabled?: boolean;
}


export interface SignupProps {
    username: string;
    email: string;
    password: string;
}

export interface TitleProps {
    title_info: string
}
