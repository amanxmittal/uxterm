import React from 'preact/compat';

const FOOD = {
  rice: (
    <>
      <ellipse cx="80" cy="36" rx="62" ry="22" fill="#f2b92c" />
      <path d="M19 33Q26 4 62 8t34 28Q82 52 52 55 20 50 19 33Z" fill="#fffdf6" />
      {[[36, 28], [48, 18], [60, 30], [44, 42], [72, 22], [78, 38], [60, 46]].map(([x, y]) => (
        <path key={x + y} d={`M${x} ${y}l7-3`} stroke="#d9d2bd" strokeWidth="3" strokeLinecap="round" />
      ))}
      {[[110, 34], [122, 42], [104, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#c5281c" />)}
    </>
  ),
  vegetables: (
    <>
      <ellipse cx="80" cy="36" rx="62" ry="22" fill="#2f8a4a" />
      {[[38, 32], [58, 24], [84, 22], [112, 28], [126, 38], [98, 44], [66, 46]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill="#8fd05a" />
      ))}
      {[[44, 42], [72, 34], [100, 30], [116, 46]].map(([x, y]) => (
        <path key={x} d={`M${x - 8} ${y - 5}h16v11h-16Z`} fill="#ff8a2b" />
      ))}
    </>
  ),
  sweet: (
    <>
      <ellipse cx="80" cy="36" rx="62" ry="22" fill="#c98a3a" />
      {[[50, 26], [108, 26], [80, 34]].map(([x, y]) => (
        <React.Fragment key={x}>
          <circle cx={x} cy={y} r="21" fill="#f59a1c" />
          <path d={`M${x - 10} ${y - 8}l4 3M${x + 4} ${y - 11}l4 3M${x + 2} ${y + 2}l4 3`} stroke="#a14c07" strokeWidth="4" strokeLinecap="round" />
        </React.Fragment>
      ))}
    </>
  ),
};

// One open tier with its food.
export default function Dish({ name }) {
  return (
    <svg className="dish" viewBox="0 0 160 96" aria-hidden="true" focusable="false">
      <path d="M8 36h144v34q0 24-24 24H32Q8 94 8 70Z" fill="#c3d0d3" />
      <path d="M24 54h14v30q-14-2-14-16Z" fill="#f1f6f6" />
      <ellipse cx="80" cy="36" rx="74" ry="30" fill="#f1f6f6" />
      <ellipse cx="80" cy="36" rx="66" ry="25" fill="#7d9096" />
      {FOOD[name]}
    </svg>
  );
}
