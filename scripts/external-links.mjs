// Shared, build-time navigation for every public page. Unconfigured profiles
// stay unpublished so an icon never links to a guessed account or placeholder.
export const externalServices = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/LateralThinkingMachine' },
  { id: 'medium', label: 'Medium', href: 'https://lateralthinkingmachines.medium.com/' },
  { id: 'x', label: 'X', href: 'https://x.com/atoposdb' },
  { id: 'note', label: 'note', href: 'https://note.com/atoposdb' },
  { id: 'zenn', label: 'Zenn', href: 'https://zenn.dev/atopos' },
];

// GitHub: official Primer Octicons (MIT). Medium: a plain typographic M.
// X: Simple Icons (CC0). Zenn: official zenn-vscode-extension (MIT).
// note: official visual-identity app icon, used without changing its geometry.
// See assets/SOCIAL-ICON-SOURCES.md and assets/ZENN-ICON-LICENSE.txt.
const icons = {
  github: '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"/></svg>',
  medium: '<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false"><text x="10" y="17" font-family="Georgia,serif" font-size="22" font-weight="700" text-anchor="middle">M</text></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>',
  note: '<svg width="32" height="32" viewBox="0 0 493 493" fill="none" aria-hidden="true" focusable="false"><rect x="1" y="1" width="490.2" height="490.2" rx="104" fill="white"/><path d="M139.2 141.7C180.4 141.7 236.8 139.6 277.3 140.7C331.6 142.1 352.1 165.8 352.8 224.2C353.5 257.3 352.8 351.9 352.8 351.9H294C294 269.1 294.3 255.4 294 229.3C293.3 206.3 286.8 195.4 269.1 193.3C250.4 191.2 198 193 198 193V352H139.2V141.7Z" fill="#040000"/><rect x="1" y="1" width="490.2" height="490.2" rx="104" stroke="#EBEBEB" stroke-width="2"/></svg>',
  zenn: '<svg width="18" height="18" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" focusable="false"><path d="M0.704257 63.3904H13.9954C14.6991 63.3904 15.3245 62.9994 15.7154 62.4522L52.3052 2.32928C52.7743 1.54745 52.227 0.609253 51.2888 0.609253H38.7013C38.0758 0.609253 37.5286 0.921986 37.2158 1.46927L0.0787912 62.2958C-0.155759 62.7649 0.156975 63.3904 0.704257 63.3904Z"/><path d="M46.5188 62.4527L63.7972 34.6976C64.3445 33.8376 63.7191 32.743 62.7027 32.743H50.1934C49.7243 32.743 49.2552 32.9776 49.0206 33.3685L31.273 61.749C30.8039 62.4527 31.3512 63.3909 32.2112 63.3909H44.9551C45.5806 63.3909 46.206 63.0781 46.5188 62.4527Z"/></svg>',
};

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function renderExternalLinks(placement, xProfileLabel = 'X') {
  return externalServices.filter(service => service.href).map(service => {
    if (!service.href.startsWith('https://')) throw new Error(`Invalid external profile: ${service.id}`);
    const textOnlyHeader = placement === 'header' && (service.id === 'github' || service.id === 'medium');
    const icon = textOnlyHeader ? null : icons[service.id];
    const iconOnly = placement === 'header' && icon;
    const label = service.id === 'x' ? xProfileLabel : service.label;
    const classes = [service.id === 'github' && placement === 'header' ? 'menu-github' : `${service.id}-link`, iconOnly ? 'social-icon-link' : icon ? 'social-labeled-link' : 'social-text-link'];
    const content = iconOnly ? icon : icon ? `${icon}<span>${service.label}</span>` : service.label;
    return `<a class="${classes.join(' ')}" data-external-service="${service.id}" href="${escape(service.href)}"${icon ? ` aria-label="${escape(label)}" title="${escape(label)}"` : ''}>${content}</a>`;
  }).join('\n');
}

export function updateExternalLinks(html, xProfileLabel = 'X') {
  for (const placement of ['header', 'footer']) {
    const pattern = new RegExp(`(<div\\b[^>]*data-social-links="${placement}"[^>]*>)[\\s\\S]*?(<\\/div>)`, 'g');
    let count = 0;
    html = html.replace(pattern, (_, open, close) => {
      count++;
      return `${open}\n${renderExternalLinks(placement, xProfileLabel)}\n${close}`;
    });
    if (count !== 1) throw new Error(`Expected one ${placement} external-link group, found ${count}`);
  }
  return html;
}
