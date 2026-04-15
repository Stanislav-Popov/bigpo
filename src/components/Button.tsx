import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'sm';

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type AnchorButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

function isAnchorButton(
  props: AnchorButtonProps | NativeButtonProps,
): props is AnchorButtonProps {
  return typeof props.href === 'string';
}

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
  } = props;

  const classes = ['button', `button--${variant}`, `button--${size}`, className]
    .filter(Boolean)
    .join(' ');

  if (isAnchorButton(props)) {
    const {
      href,
      children: _children,
      variant: _variant,
      size: _size,
      className: _className,
      ...anchorProps
    } = props;

    return (
      <a className={classes} href={href} {...anchorProps}>
        <span>{children}</span>
        <span className="button__line" aria-hidden="true" />
      </a>
    );
  }

  const {
    children: _children,
    variant: _variant,
    size: _size,
    className: _className,
    ...buttonProps
  } = props;

  return (
    <button className={classes} {...buttonProps}>
      <span>{children}</span>
      <span className="button__line" aria-hidden="true" />
    </button>
  );
}
