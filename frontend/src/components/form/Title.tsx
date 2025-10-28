import { TitleProps } from "./types";

const Title = ({ title_info }: TitleProps) => {
  return (
    <div className="text-center py-8 text-2xl font-bold text-[#3D405B]">
      <h1>{title_info}</h1>
    </div>
  );
};

export default Title;
