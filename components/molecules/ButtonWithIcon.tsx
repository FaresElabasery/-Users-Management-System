import React from 'react';
import { Button, ButtonProps } from '../atoms/Button';
import { Icon, IconName } from '../atoms/Icon';

interface ButtonWithIconProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon'> {
  iconName: IconName;
  iconPosition?: 'left' | 'right';
  iconSize?: number;
}

export const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  iconName,
  iconPosition = 'left',
  iconSize = 16,
  children,
  ...props
}) => {
  const iconElement = <Icon name={iconName} size={iconSize} className="stroke-[2.5]" />;

  return (
    <Button
      leftIcon={iconPosition === 'left' ? iconElement : undefined}
      rightIcon={iconPosition === 'right' ? iconElement : undefined}
      {...props}
    >
      {children}
    </Button>
  );
};
