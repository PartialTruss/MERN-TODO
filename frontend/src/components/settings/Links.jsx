const Links = ({ src, description, href }) => {
  return (
    <ul>
      <li className="flex items-center group">
        <img
          className="w-7 opacity-90 group-hover:opacity-100 transition-opacity"
          src={src}
          alt=""
        />
        <a
          href={href}
          target={href ? "_blank" : undefined}
          rel={href ? "noopener noreferrer" : undefined}
          className="mx-2 text-[#F4F1DE] opacity-90 group-hover:opacity-100 underline-offset-4 group-hover:underline"
        >
          {description}
        </a>
      </li>
    </ul>
  );
};

export default Links;
