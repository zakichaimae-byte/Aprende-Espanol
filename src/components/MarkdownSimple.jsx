// Renderizador ligero de Markdown estático para los artículos del blog (sin dependencias externas).
import React from 'react'

function renderInline(texto) {
  const partes = texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return partes.map((parte, idx) => {
    if (parte.startsWith('**') && parte.endsWith('**')) {
      return <strong key={idx} className="font-bold text-charbon">{parte.slice(2, -2)}</strong>
    }
    if (parte.startsWith('*') && parte.endsWith('*')) {
      return <em key={idx} className="italic">{parte.slice(1, -1)}</em>
    }
    if (parte.startsWith('`') && parte.endsWith('`')) {
      return <code key={idx} className="rounded bg-crema px-1.5 py-0.5 font-mono text-xs text-rojo">{parte.slice(1, -1)}</code>
    }
    return parte
  })
}

export default function MarkdownSimple({ contenido }) {
  const bloques = String(contenido || '').split(/\n\n+/)

  return (
    <div className="space-y-4 text-base leading-relaxed text-charbon/85">
      {bloques.map((bloque, i) => {
        const b = bloque.trim()
        if (b.startsWith('## ')) {
          return (
            <h2 key={i} className="pt-3 font-display text-2xl font-extrabold text-charbon">
              {b.slice(3)}
            </h2>
          )
        }
        if (b.startsWith('### ')) {
          return (
            <h3 key={i} className="pt-2 font-display text-xl font-bold text-rojo">
              {b.slice(4)}
            </h3>
          )
        }
        if (b.split('\n').every((l) => l.trim().startsWith('- ') || /^\d+\.\s/.test(l.trim()))) {
          const esOrdenada = /^\d+\.\s/.test(b.split('\n')[0].trim())
          const Tag = esOrdenada ? 'ol' : 'ul'
          return (
            <Tag
              key={i}
              className={`space-y-2 pl-5 ${esOrdenada ? 'list-decimal' : 'list-disc'}`}
            >
              {b.split('\n').map((linea, j) => (
                <li key={j}>{renderInline(linea.trim().replace(/^(- |\d+\.\s)/, ''))}</li>
              ))}
            </Tag>
          )
        }
        return <p key={i}>{renderInline(b)}</p>
      })}
    </div>
  )
}
