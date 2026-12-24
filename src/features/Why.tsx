
const whys = [
  ['“My voice shakes when everyone looks at me.”', 'Practise 30 seconds at a time, then join free fluency batches and debates.'],
  ['“I want real friends, not just contacts.”', 'Connect Circle: small peer circles for friendship and support. Check current fees on the form.'],
  ['“I learn theory, but I’ve never done the real thing.”', 'Live project tracks: market research, campus activations and corporate collaborations.'],
  ['“I have an idea and nobody to build it with.”', 'Weekly peer check-ins, MVP testing and pitching with other builders.'],
]
export function Why() {
  return <section className="why" id="why"><h2>Don’t just watch. Jump in.</h2>
    <p>A free global speaking and leadership community: 6,000+ members and 45+ campuses, as published by InteractUp. Tap what sounds like you.</p>
    <div>{whys.map(([feel, answer]) => <details key={feel} name="why"><summary>{feel}</summary><span>{answer}</span></details>)}</div></section>
}
