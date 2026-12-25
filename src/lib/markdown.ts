export function renderMarkdown(markdown: string): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const inline = (s: string) => {
    let out = esc(s);
    out = out.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 text-[0.92em] font-mono">$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline decoration-teal-300 hover:decoration-teal-600">$1</a>');
    return out;
  };

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing fence
      blocks.push(`<pre class="bg-slate-900 text-slate-100 rounded-[10px] p-4 my-5 overflow-x-auto text-[13px] leading-[1.6] font-mono"><code>${esc(code.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const tag = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
      const cls = level === 1
        ? 'text-[30px] md:text-[36px] font-bold font-display text-navy leading-[1.2] mt-8 mb-4'
        : level === 2
        ? 'text-[22px] md:text-[26px] font-bold font-display text-navy leading-[1.25] mt-8 mb-3'
        : 'text-[17px] md:text-[19px] font-semibold font-display text-navy leading-[1.3] mt-6 mb-2';
      blocks.push(`<${tag} class="${cls}">${inline(heading[2].trim())}</${tag}>`);
      i++; continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      blocks.push('<hr class="border-slate-200 my-8" />');
      i++; continue;
    }

    if (line.trim().startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(`<li class="pl-1">${inline(lines[i].trim().slice(2))}</li>`);
        i++;
      }
      blocks.push(`<ul class="list-disc pl-5 space-y-2 my-4 text-[15px] md:text-[16px] text-slate-700 leading-[1.8]">${items.join('')}</ul>`);
      continue;
    }

    if (line.trim().startsWith('> ')) {
      const quotes: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quotes.push(inline(lines[i].trim().slice(2)));
        i++;
      }
      blocks.push(`<blockquote class="border-l-4 border-teal-300 pl-4 py-1 my-5 text-slate-700 italic">${quotes.join('<br />')}</blockquote>`);
      continue;
    }

    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].match(/^#{1,3}\s+/) &&
      !/^(-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('> ')
    ) {
      para.push(inline(lines[i].trim()));
      i++;
    }
    blocks.push(`<p class="text-[15px] md:text-[16px] text-slate-700 font-body leading-[1.85] my-4">${para.join(' ')}</p>`);
  }
  return blocks.join('\n');
}
