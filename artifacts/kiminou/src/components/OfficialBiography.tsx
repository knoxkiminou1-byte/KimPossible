import profile from "@/content/author-profile.json";

export default function OfficialBiography() {
  return (
    <div data-testid="official-biography" className="space-y-5 text-inherit leading-relaxed">
      <p>I was born in Hayward and raised in East Palo Alto. I write poetry and fiction, and much of my work deals with faith, family and the experiences of Black boys growing into men.</p>
      <p>{profile.shortBio}</p>
      <p>His bibliography comprises eight poetry collections and two children's books.</p>
      <p>I write about people who are still trying to understand themselves. Faith, family and love often find their way into those stories.</p>
      <p>He graduated from Ygnacio Valley High School in 2025, with a background in varsity basketball and football.</p>
      <p>I work with Artists and Athletes for Change. KimYaps is where I explore literature, psychology, philosophy and faith.</p>
      <div className="border-t border-current/15 pt-5">
        <h3 className="font-serif text-xl mb-3">Recent literary acceptances</h3>
        <ul className="space-y-4 text-sm">
          {profile.recentAcceptances.map(({ venue, acceptedOn, titles }) => (
            <li key={venue}>
              <p className="font-medium">{venue}</p>
              <p className="opacity-80">Accepted {acceptedOn} · Forthcoming</p>
              <p>{titles.join(" · ")}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm opacity-75">Acceptance dates are shown above; publication dates have not been confirmed.</p>
      </div>
      <p>Thanks for taking the time to learn a little about me.</p>
    </div>
  );
}
