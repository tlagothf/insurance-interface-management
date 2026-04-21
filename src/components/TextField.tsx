import type { InputHTMLAttributes } from 'react'

export function TextField(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-full rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 shadow-inner shadow-slate-900/5 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-400"
      {...props}
    />
  )
}
