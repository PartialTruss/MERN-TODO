interface AvatarProps {
  username: string;
}

const Avatar = ({ username }: AvatarProps) => {
  return (
    <div className="avatar">
      <span>{username}</span>
    </div>
  );
};

export default Avatar;
