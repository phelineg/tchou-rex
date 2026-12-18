const paths = {
  right:'M5 12h14m-7-7 7 7-7 7',
  left:'M19 12H5m7-7-7 7 7 7',
  down:'m6 9 6 6 6-6',
  close:'M6 6l12 12M6 18 18 6',
  sound:'M11 4 5 9H2v6h3l6 5zM15 9q3 3 0 6m3-10q7 7 0 14',
  muted:'M11 4 5 9H2v6h3l6 5zM16 10l5 5m0-5-5 5',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z',
  heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 3-2h3m-3-3 3 3-3 3',
  solid:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  liquid:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Z',
  gas:'M12 7a5 5 0 1 0 0 .1M21 15a4 4 0 1 0 0 .1M8 18a3 3 0 1 0 0 .1',
  fire:'M12 2Q14 8 9 11L7 7Q0 17 10 21C8 18 11 15 13 13q3 4 1 8Q27 14 12 2Z',
  danger:'M12 3 2 20h20ZM12 10v4m0 3v.1',
  rare:'M2 9l5-6h10l5 6-10 12ZM2 9h20M12 3 8 9l4 12 4-12Z',
  radio:'M9 10 6 4Q2 7 2 12h6Zm6 0 3-6q4 3 4 8h-6Zm-4 5-4 6q5 2 10 0l-4-6Zm2-3a1 1 0 1 0-2 0 1 1 0 0 0 2 0',
  lab:'M8 3h8m-6 0v7L3 21h18l-7-11V3M7 15h10',
  unknown:'M6 8a6 6 0 1 1 9 5q-3 1-3 3m0 4v.1',
  leaf:'M5 18Q0 3 21 3q0 21-16 15ZM3 21l12-12',
  meat:'M9 14C3 8 13-1 19 5s-2 15-8 11l-4 4q-3 3-3 0-4-1-1-4l5-3ZM17 8a2 2 0 1 0 0 .1',
  fish:'M7 12q8-11 15 0-7 11-15 0L2 7v10Zm10-1v.2',
  ruler:'M2 9h20v9H2zM6 9v4m4-4v2m4-2v4m4-4v2',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  repeat:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',
  play:'M6 3v18l14-9Z',
  pause:'M7 4h3v16H7zm7 0h3v16h-3z',
  check:'m4 12 5 5L20 6',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  small:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6'
}
export function icon(name,filled=false) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}
export const bulb = `<svg class="bulb" aria-hidden="true" viewBox="0 0 66 66" fill="none" stroke="#1b344c" stroke-width="3.3" stroke-linecap="round">
 <g transform="rotate(-12 33 33)">
 <path d="M25 46c0-8-10-9-10-20a18 18 0 1 1 36 0c0 11-10 12-10 20Z" fill="#ffca34"/>
 <path d="M22 25q1-8 9-10" stroke="white" stroke-width="4"/>
 <path d="M33 45V33l-5-5m5 5 6-5M25 47h16v6q-8 13-16 0Z" fill="#effaff"/>
 <path d="M26 52h14M4 26h4m1-14 4 3m40 0 4-3m1 14h4M8 41l4-3m43 0 4 3"/>
 </g></svg>`
