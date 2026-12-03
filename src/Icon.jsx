import React from 'react';
const paths = {
 dashboard:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 tasks:<><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 4V2h6v2M8 10l2 2 4-4M8 16h8"/></>,
 calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15h2m4 0h2"/></>,
 book:<><path d="M12 7c-3-3-6-3-10-2v15c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 2v14"/></>,
 plus:<path d="M12 5v14M5 12h14"/>, search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>, check:<path d="m5 12 4 4L19 6"/>, clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
 arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>, left:<path d="m15 18-6-6 6-6"/>, right:<path d="m9 18 6-6-6-6"/>, close:<path d="m6 6 12 12M18 6 6 18"/>,
 edit:<><path d="m14 5 5 5M4 20l4-1 12-12-4-4L4 15z"/></>, trash:<><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></>, menu:<path d="M4 6h16M4 12h16M4 18h16"/>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>, moon:<path d="M20 15a8.5 8.5 0 0 1-11-11 9 9 0 1 0 11 11Z"/>, flag:<path d="M5 21V4m0 1c5-4 8 4 14 0v11c-6 4-9-4-14 0"/>, alert:<><path d="m12 3 10 18H2zM12 9v5m0 3v.1"/></>, more:<><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>, settings:<><circle cx="12" cy="12" r="3"/><path d="m10 2 4 0 1 4 3 1 3 3v4l-3 3-3 1-1 4h-4l-1-4-3-1-3-3v-4l3-3 3-1z"/></>, download:<><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></>, inbox:<><path d="M3 5h18v15H3zM3 13h5l2 3h4l2-3h5"/></>
};
export default function Icon({name,size=20,...props}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>}
