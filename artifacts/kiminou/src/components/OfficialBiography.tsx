import profile from "@/content/author-profile.json";

export default function OfficialBiography() {
  return (
    <div data-testid="official-biography" className="space-y-5 text-inherit leading-relaxed">
      <p>{profile.shortBio}</p>
      <p>His bibliography includes eight poetry collections and two children's books, published under Kiminou Knox Publishing. His writing addresses Black boyhood, faith, masculinity, family, love, grief, and imagination. His poems also appear in Ink &amp; Echo, published by Pyrrhic Press.</p>
      <p>Alongside his writing, Knox plays basketball and hosts conversations about faith, identity, relationships, and creative work on KimYaps. His work with AAFC brings together artists and athletes in community service.</p>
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
