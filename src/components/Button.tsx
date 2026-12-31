import type { ButtonHTMLAttributes } from 'react';
import { Arrow } from './Arrow';

export function Button({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`button ${className}`} {...props}>{children} <Arrow /></button>;
}
