function Pattern({ page, activeJob }: { page: string; activeJob: number }) {
  switch (page) {
    case "#about":
      return (
        <>
          <path pathLength="1" d="M35 57 93 39 171 16" />
          {[[35, 57], [93, 39], [171, 16]].map(([x, y], i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <text y="18" textAnchor="middle" stroke="none" fill="#c7a8ff" fontSize="12">
                {["Corvallis", "Salem", "Seattle"][i]}
              </text>
              <path className="note" style={{ animationDelay: 350 + i * 150 + "ms" }}
                d="M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8" fill="#f3d493" stroke="none" />
            </g>
          ))}
        </>
      );
    case "#experience":
      return (
        <>
          <path pathLength="1" d="M30 40H190" />
          {[30, 190].map(x => (
            <circle key={x} cx={x} cy="40" r="5" fill="#12111b" />
          ))}
          <circle className="job-marker" cx={activeJob === 0 ? 30 : 190} cy="40" r="8" fill="#f3d493" stroke="none" />
        </>
      );
    case "#education":
      return (
        <>
          <path pathLength="1" d="M20 40H200M110 5V75" opacity=".45" />
          <path pathLength="1" d="M20 40C50 -46 80 126 110 40S170 -46 200 40" />
          <path pathLength="1" d="M20 40H50V65H80V40H110V15H140V40H170V65H200" stroke="#f3d493" />
        </>
      );
    case "#projects":
      return (
        <>
          {[12, 40, 68].map((y, i) => (
            <g key={y} style={{ animationDelay: 300 + i * 120 + "ms" }}>
              <path pathLength="1" d={`M25 40H75C105 40 105 ${y} 135 ${y}H190`} />
              <circle cx="190" cy={y} r="4" fill="#f3d493" stroke="none" className="note" />
            </g>
          ))}
          <circle cx="25" cy="40" r="5" fill="#12111b" />
        </>
      );
    case "#hobbies":
      return (
        <>
          {[[74, 16], [146, 64], [110, 40], [74, 64], [146, 16]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect className="note" style={{ animationDelay: 300 + i * 105 + "ms" }}
                x="-10" y="-10" width="20" height="20" rx="2" fillOpacity=".32"
                fill="currentColor" stroke="currentColor" color={y === 40 ? "#f3d493" : y < 40 ? "#ef90c4" : "#8ebeff"} />
            </g>
          ))}
        </>
      );
    case "#contact":
      return (
        <>
          <path pathLength="1" d="M12 59C56 59 67 10 92 32S56 73 69 49Q88 21 152 34" />
          <g className="letter" stroke="#f3d493">
            <rect x="152" y="21" width="42" height="28" rx="3" />
            <path d="m153 23 20 15 20-15" />
          </g>
        </>
      );
  }
}

export function SectionBackdrop({ page, activeJob = 0 }: { page: string; activeJob?: number }) {
  return (
    <svg className="section-backdrop" aria-hidden="true" viewBox="0 0 220 80"
      fill="none" stroke="#bb9bec" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <Pattern page={page} activeJob={activeJob} />
    </svg>
  );
}
