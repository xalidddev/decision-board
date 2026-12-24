import { useState } from 'react'

function AddForm({ placeholder, onAdd, onCancel, button = 'Add', start = '' }) {
  const [text, setText] = useState(start)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return setError('Please write something')
    const problem = onAdd(value)
    if (problem) return setError(problem)
    setText('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[6px]">
      <div className="flex w-full gap-[10px]">
        <div className="flex h-[44px] min-w-0 flex-1 justify-center rounded-[10px] border border-[#e2e6f2] bg-white dark:border-slate-700 dark:bg-slate-800">
          <input value={text} maxLength={60} placeholder={placeholder} aria-label={placeholder}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && onCancel?.()}
            className="w-[88%] bg-transparent text-[15px] text-slate-900 outline-none dark:text-white" />
        </div>
        <button className="h-[44px] w-[66px] cursor-pointer rounded-[10px] bg-brand text-[15px] font-semibold text-white hover:opacity-90">{button}</button>
      </div>
      {error && <p className="text-[13px] text-red-500">{error}</p>}
    </form>
  )
}

export default AddForm
