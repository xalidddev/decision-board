import { useState } from 'react'
import AddForm from './AddForm'

function OptionItem({ option, percent, selected, manage, onSelect, onRename, onRemove }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <AddForm button="Save" start={option.name} placeholder="Option name" onCancel={() => setEditing(false)}
        onAdd={(name) => {
          const problem = onRename(option.id, name)
          if (!problem) setEditing(false)
          return problem
        }} />
    )
  }

  return (
    <div className="group flex w-full flex-col gap-[7px] md:gap-[4px]">
      <div className="flex w-full h-[32px] items-center gap-[10px] text-[25px] font-medium text-[#1a2238] dark:text-white md:h-[22px] md:text-[17px]">
        <button onClick={() => onSelect(option.id)} aria-pressed={selected}
          className={`flex min-w-0 flex-1 cursor-pointer items-center gap-[8px] text-left md:gap-[6px] ${selected ? 'font-bold' : ''}`}>
          <svg viewBox="0 0 16 16" className="size-[20px] shrink-0 md:size-[13px]">
            <circle cx="8" cy="8" r="6.5" strokeWidth="2.5" stroke="currentColor" fill={selected ? 'currentColor' : 'none'} />
          </svg>
          <span className="truncate">{option.name}</span>
        </button>
        <div className={`${manage ? 'flex' : 'hidden'} gap-[14px] text-slate-400 md:flex md:gap-[8px] md:text-[15px] md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100`}>
          <button className="cursor-pointer" onClick={() => setEditing(true)} aria-label={`Edit ${option.name}`}>✎</button>
          <button className="cursor-pointer" onClick={() => onRemove(option.id)} aria-label={`Remove ${option.name}`}>✕</button>
        </div>
        <span className={selected ? 'font-bold' : ''}>{percent}%</span>
      </div>
      <svg className="h-[14px] w-full shrink-0 overflow-hidden rounded-full bg-track md:h-[9px] dark:bg-slate-700">
        <rect width={`${percent}%`} height="100%" rx="7" className={`transition-all duration-500 ${selected ? 'fill-brand' : 'fill-soft'}`} />
      </svg>
    </div>
  )
}

export default OptionItem
