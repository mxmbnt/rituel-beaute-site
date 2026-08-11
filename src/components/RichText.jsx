/**
 * Rend les blocs extraits de _capture (voir src/data/content.json).
 * Les suites de paragraphes courts sont regroupées en liste à puces,
 * comme dans le template d'origine.
 */
export function RichText({ blocks }) {
  const out = []
  let bullets = []

  const flush = (key) => {
    if (!bullets.length) return
    out.push(
      <ul key={`ul-${key}`} className="my-5 flex flex-col gap-2.5">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-body">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-sand" />
            {b}
          </li>
        ))}
      </ul>
    )
    bullets = []
  }

  blocks.forEach((b, i) => {
    const isShortP = b.tag === 'P' && b.text.length < 45 && !b.text.endsWith(':')

    if (isShortP) {
      bullets.push(b.text)
      return
    }
    flush(i)

    if (b.tag === 'H2') {
      out.push(
        <h2 key={i} className="mt-12 text-[28px] font-light tracking-[-0.01em] sm:text-[32px]">
          {b.text}
        </h2>
      )
    } else if (b.tag === 'H3') {
      out.push(
        <h3 key={i} className="mt-9 text-[22px] font-light">
          {b.text}
        </h3>
      )
    } else if (b.tag === 'H4' || b.tag === 'H5') {
      out.push(
        <h4 key={i} className="mt-7 text-[18px] font-normal">
          {b.text}
        </h4>
      )
    } else {
      out.push(
        <p key={i} className="mt-4 text-[16px] leading-[1.75] text-body">
          {b.text}
        </p>
      )
    }
  })

  flush('end')
  return <div>{out}</div>
}
