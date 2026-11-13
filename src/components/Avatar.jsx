import { User } from "lucide-react";

export const Avatar = ({
  src,
  alt = "Avatar",
  name,
  size = "md",
  variant = "circular",
  className = "",
  ...rest
}) => {
  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-lg",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
  };

  const variants = {
    circular: "rounded-full",
    rounded: "rounded-xl",
    square: "rounded-none",
  };

  const getInitials = (str) => {
    if (!str) return "";
    const parts = str.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return str.substring(0, 2).toUpperCase();
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center font-medium bg-gray-200 text-gray-700 overflow-hidden select-none ${sizes[size] || sizes.md} ${variants[variant] || variants.circular} ${className}`}
      {...rest}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : name ? (
        <span>{getInitials(name)}</span>
      ) : (
        <User size={iconSizes[size] || 20} className="text-gray-400" />
      )}
    </div>
  );
};

export default Avatar;
