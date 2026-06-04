function StageCard({ stage }) {
  return (
    <article className="rounded-[32px] border border-[#e3e3dd] bg-white p-8 shadow-[0_40px_120px_rgba(139,142,144,0.12)]">
      <div className="flex items-center justify-between gap-4 border-b border-[#e3e3dd] pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#8f1b11]">Этап {stage.step}</p>
          <h3 className="mt-3 text-3xl font-semibold text-[#1a1c19]">{stage.title}</h3>
        </div>
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#ffdad4] text-2xl text-[#8f1b11]">
          {stage.code}
        </div>
      </div>

      <p className="mt-8 text-sm leading-7 text-[#51443f]">{stage.description}</p>

      <div className="mt-8 space-y-4">
        {stage.details.map(detail => (
          <div key={detail.label} className="flex flex-col gap-2 rounded-3xl bg-[#fafaf3] p-4 text-sm text-[#51443f] sm:flex-row sm:items-center sm:justify-between">
            <span className="uppercase tracking-[0.24em] text-[#6c5d58]">{detail.label}</span>
            <span className="font-semibold text-[#1a1c19]">{detail.value}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default StageCard;
