type ButtonProps = React.ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger';
};

const variants = {
  primary: 'bg-zinc-900 text-white hover:bg-zinc-700',
  secondary: 'border border-zinc-300 hover:bg-zinc-50',
  danger: 'border border-red-300 text-red-600 hover:bg-red-50',
};

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={`rounded-md px-3 py-1.5 text-sm font-medium ${variants[variant]} ${className}`} {...props} />;
}