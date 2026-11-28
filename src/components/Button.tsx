import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  leftIcon,
  rightIcon,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  isLoading = false,
  disabled,
  children,
  className = '',
  ...props
}) => {
  const isButtonLoading = loading || isLoading;
  const effectiveLeftIcon = leftIcon || (iconPosition === 'left' ? icon : null);
  const effectiveRightIcon = rightIcon || (iconPosition === 'right' ? icon : null);

  // Base styles: pill rounded, flex centering, smooth transitions
  const baseStyles =
    'rounded-pill font-semibold inline-flex items-center justify-center transition-all duration-150 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

  // Height and padding sizing
  // Prompt requirement: Primary variant is 52px, full pill
  const sizeStyles: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'h-9 px-4 text-caption',
    md: 'h-[52px] px-6 text-card-title',
    lg: 'h-[56px] px-8 text-section',
    xl: 'h-[58px] px-8 text-section',
  };

  // Variants according to prompt:
  // - primary: banana bg (#F5C83B), forest text (#0F4D3A), 52px, full pill
  // - secondary: success tint bg (#E6F4EA), forest text
  // - outline: forest border (border-2 border-forest), forest text
  // - ghost/text: transparent bg, forest text
  // - accent: leaf green bg
  const variantStyles: Record<'primary' | 'secondary' | 'outline' | 'ghost' | 'accent', string> = {
    primary: 'bg-banana text-forest hover:brightness-105 shadow-soft active:brightness-95',
    secondary: 'bg-tint-success text-forest hover:bg-[#D5EAD9] active:bg-[#C2DFCA]',
    outline: 'border-2 border-forest bg-transparent text-forest hover:bg-tint-success/40',
    ghost: 'bg-transparent text-forest hover:bg-tint-success/30',
    accent: 'bg-leaf text-forest hover:brightness-105 shadow-soft active:brightness-95',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      disabled={disabled || isButtonLoading}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {isButtonLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : effectiveLeftIcon ? (
        <span className="mr-2 inline-flex shrink-0">{effectiveLeftIcon}</span>
      ) : null}

      <span>{children}</span>

      {!isButtonLoading && effectiveRightIcon ? (
        <span className="ml-2 inline-flex shrink-0">{effectiveRightIcon}</span>
      ) : null}
    </button>
  );
};
