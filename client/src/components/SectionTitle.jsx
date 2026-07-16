function SectionTitle({ eyebrow, title, description }) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-emerald-800">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-slate-600 md:text-lg">{description}</p> : null}
    </header>
  )
}

export default SectionTitle
