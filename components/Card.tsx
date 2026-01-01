 
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export default function Card({ title, children, className = '', ...props }: CardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`} {...props}>
      {title && <h2 className="text-2xl font-bold mb-4 text-gray-900">{title}</h2>}
      {children}
    </div>
  )
}
