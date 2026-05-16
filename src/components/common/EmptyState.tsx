import { Mascot } from './Mascot'

interface Props {
  title: string
  description?: string
  action?: React.ReactNode
}

export const EmptyState = ({ title, description, action }: Props) => (
  <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
    <Mascot mood="sleep" size={80} />
    <div>
      <p className="text-2xl font-bold text-cocoa">{title}</p>
      {description && <p className="text-lg text-cocoa-soft mt-2">{description}</p>}
    </div>
    {action}
  </div>
)
