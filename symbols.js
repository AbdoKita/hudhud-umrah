// Decorative outline icons. Accessible names stay in the adjacent label.
const uiSymbol=(()=>{
 const paths={
  lock:'M6 14h20v15H6z M10 14V9a6 6 0 0 1 12 0v5 M16 20v3',
  family:'M5 9a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M19 9a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M2 25v-4q0-6 7-6 M30 25v-4q0-6-7-6 M12 19a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M9 29q1-6 7-6t7 6',
  plate:'M9 16a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M3 5v7q2 4 4 0V5 M5 14v13 M28 27V5q-4 2-3 12h3',
  wave:'M6 18q-3-5 1-5l5 5-4-10q0-4 3-2l4 8-2-10q2-3 4 0l2 10V6q2-3 4 1v10l2-5q3-2 3 2l-2 9q-7 13-17 0z M3 10l1-5 M27 3l3 5',
  chat:'M4 5h24v17H16l-8 6 1-6H4zM10 11h12M10 16h7',
  hands:'M12 28l-8-8V8q2-3 4 0l1 8m5 6-5-6q1-4 4-1l3 4 3-4q3-3 4 1l-5 6m5-6 1-8q2-3 4 0v12l-8 8 M16 3v6 M12 5l4 4 4-4',
  bear:'M7 12a5 5 0 1 1 6-7h6a5 5 0 1 1 6 7q6 15-9 15T7 12 M12 14v1 M20 14v1 M14 20h4l-2 2z',
  moon:'M26 21A12 12 0 0 1 11 4a13 13 0 1 0 15 17z M23 4v8m-4-4h8',
  cup:'M7 10h18l-3 18H10zM5 10h22M16 10l3-6h6M10 18h13',
  sun:'M9 16a7 7 0 1 0 14 0 7 7 0 1 0-14 0M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2',
  report:'M11 6H5v23h22V6h-6M11 3h10v6H11zM11 15h10M11 21h7',
  cap:'M2 12l14-7 14 7-14 7zM7 15v8q9 6 18 0v-8 M29 13v10',
  camera:'M3 9h7l3-4h6l3 4h7v18H3z M10 18a6 6 0 1 0 12 0 6 6 0 1 0-12 0',
  star:'M16 3l4 8 9 2-6.5 6.5L24 29l-8-5-8 5 1.5-9.5L3 13l9-2Z',
  time:'M4 18a12 12 0 1 0 24 0 12 12 0 1 0-24 0M13 2h6m-3 0v4m0 5v7l4 2'
 }
 return key=>'<svg class="uiSymbol" aria-hidden="true" width="1.15em" height="1.15em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'
})()
