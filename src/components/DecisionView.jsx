import { useState } from 'react'
import AddForm from './AddForm'
import OptionItem from './OptionItem'
import TrashIcon from './TrashIcon'

function DecisionView({ decision, dark, onTheme, onUpdate, onDelete, titleTaken }) {
  const { id, title, options, lastChoiceId } = decision
  const [selectedId, setSelectedId] = useState(lastChoiceId)
  const [editing, setEditing] = useState(false)
  const [manage, setManage] = useState(false)
  const lastChoice = options.find((o) => o.id === lastChoiceId)
  const total = options.reduce((sum, o) => sum + o.count, 0)
  const canChoose = options.some((o) => o.id === selectedId) && selectedId !== lastChoiceId

  const exists = (name, skipId) => options.some((o) => o.id !== skipId && o.name.toLowerCase() === name.toLowerCase())

  function addOption(name) {
    if (exists(name)) return 'This option already exists'
    onUpdate(id, (d) => ({ ...d, options: [...d.options, { id: crypto.randomUUID(), name, count: 0 }] }))
  }

  function renameOption(optionId, name) {
    if (exists(name, optionId)) return 'This option already exists'
    onUpdate(id, (d) => ({ ...d, options: d.options.map((o) => (o.id === optionId ? { ...o, name } : o)) }))
  }

  function removeOption(optionId) {
    onUpdate(id, (d) => ({
      ...d,
      options: d.options.filter((o) => o.id !== optionId),
      lastChoiceId: d.lastChoiceId === optionId ? null : d.lastChoiceId,
    }))
  }

  function choose() {
    onUpdate(id, (d) => {
      if (d.lastChoiceId === selectedId) return d
      return {
        ...d,
        lastChoiceId: selectedId,
        options: d.options.map((o) => (o.id === selectedId ? { ...o, count: o.count + 1 } : o)),
      }
    })
  }

  return (
    <main className="flex min-w-0 flex-1 justify-center">
      <div className="flex w-[86.7%] flex-col md:w-[87.5%]">
        <div className="h-px shrink-0 md:h-[24px]" />
        {editing ? (
          <AddForm button="Save" start={title} placeholder="Your question" onCancel={() => setEditing(false)}
            onAdd={(value) => {
              if (titleTaken(value, id)) return 'This decision already exists'
              onUpdate(id, (d) => ({ ...d, title: value }))
              setEditing(false)
            }} />
        ) : (
          <div className="group flex w-full items-center justify-between gap-[10px]">
            <h2 className="min-w-0 break-words text-[28px] leading-[34px] font-bold text-navy md:text-[22px] md:leading-[28px] dark:text-white">{title}</h2>
            <div className="hidden shrink-0 items-center gap-[10px] text-[16px] md:flex">
              <button className="cursor-pointer text-slate-400 opacity-0 group-hover:opacity-100 focus-visible:opacity-100" onClick={() => setEditing(true)} aria-label="Edit question">✎</button>
              <button className="flex cursor-pointer items-center gap-[6px] text-red-500" onClick={() => onDelete(id)}>
                <TrashIcon />
                Delete
              </button>
            </div>
          </div>
        )}
        <div className="h-[26px] shrink-0 md:h-[6px]" />
        <p className="hidden h-[20px] text-[15px] leading-[20px] text-muted md:block">
          {options.length} {options.length === 1 ? 'option' : 'options'} · last choice: {lastChoice?.name ?? 'none'}
        </p>
        <div className="hidden h-[19px] shrink-0 md:block" />

        <div className="flex w-full flex-col gap-[17px] md:gap-[9px]">
          {options.length === 0 && <p className="text-[15px] text-muted">No options yet. Add your first one below.</p>}
          {options.map((o) => (
            <OptionItem key={o.id} option={o} selected={o.id === selectedId} manage={manage}
              percent={total ? Math.round((o.count / total) * 100) : 0}
              onSelect={setSelectedId} onRename={renameOption} onRemove={removeOption} />
          ))}
        </div>

        <div className="flex w-full flex-col gap-[16px] md:gap-[15px]">
          <div className="h-[3px] md:h-0" />
          <button onClick={choose} disabled={!canChoose}
            className={`h-[64px] w-full shrink-0 cursor-pointer rounded-[16px] bg-brand text-[24px] font-semibold text-white disabled:cursor-default md:h-[44px] md:rounded-[10px] md:text-[16px] ${canChoose ? '' : 'md:hidden'}`}>
            Choose
          </button>
          <AddForm placeholder="Add an option..." onAdd={addOption} />

          {lastChoice && (
            <div role="status" className="flex min-h-[45px] w-full items-center justify-center rounded-[10px] bg-[#eaf8ef] text-[16px] font-semibold text-green-700 dark:bg-green-950 dark:text-green-300">
              <span className="w-[88%]">✓ Result: {lastChoice.name} is your choice</span>
            </div>
          )}

          <div className="flex w-full items-center justify-between text-[15px] text-muted md:hidden">
            <button className="cursor-pointer" onClick={() => setManage(!manage)}>{manage ? 'Done' : 'Edit options'}</button>
            <button className="cursor-pointer" onClick={() => setEditing(true)}>Edit question</button>
            <button className="flex cursor-pointer items-center gap-[4px] text-red-500" onClick={() => onDelete(id)}>
              <TrashIcon />
              Delete
            </button>
            <button className="cursor-pointer" onClick={onTheme} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button>
          </div>
        </div>
        <div className="h-[22px] shrink-0" />
      </div>
    </main>
  )
}

export default DecisionView
