import profile from "@/content/author-profile.json";

export default function OfficialBiography() {
  return (
    <div data-testid="official-biography" className="space-y-5 text-inherit leading-relaxed">
      <p>{profile.shortBio}</p>
      <p>His bibliography comprises eight poetry collections and two children's books. He writes about Black boyhood, faith, masculinity, family, love and grief.</p>
      <p>He graduated from Ygnacio Valley High School in 2025, with a background in varsity basketball and football.</p>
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
    </div>
  );
}
