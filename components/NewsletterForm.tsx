import { site } from "@/lib/site";

// Plain HTML form posting straight to Buttondown: no JS, no API key.
export function NewsletterForm() {
  if (!site.buttondownUsername) return null;

  return (
    <form
      action={`https://buttondown.com/api/emails/embed-subscribe/${site.buttondownUsername}`}
      method="post"
      target="_blank"
      className="not-prose mt-12 border-l-4 border-blue pl-4"
    >
      <label htmlFor="bd-email" className="block font-semibold">
        Get new posts by email
      </label>
      <p className="text-base text-smoke mt-1">
        Backend systems, Postgres and AI agents. No spam, unsubscribe anytime.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          id="bd-email"
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="flex-1 min-w-0 border border-cement px-3 py-2 text-base"
        />
        <button
          type="submit"
          className="bg-blue text-white px-4 py-2 text-base font-['Departure_Mono'] hover:opacity-90"
        >
          Subscribe
        </button>
      </div>
    </form>
  );
}
