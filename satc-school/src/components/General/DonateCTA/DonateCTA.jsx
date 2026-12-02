export default function DonateCTA({
  title = 'Help CCA Secure a Lasting Home!',
  description,
  buttonText = 'Support Our Mission',
}) {
  return (
    <section className="p-6 md:p-8 rounded-xl shadow-sm bg-white border border-sky-100 space-y-4">
      <div className="space-y-1">
        <p className="text-center text-xs bg-gradient-to-br from-purple-600 to-pink-700 font-nunito text-transparent bg-clip-text font-bold">
          SUPPORT OUR ACADEMY
        </p>
        <h2 className="text-center text-xl bg-gradient-to-br from-purple-600 to-pink-700 font-nunito text-transparent bg-clip-text font-bold">
          {title}
        </h2>
      </div>
      {description && <p className="text-center p-2">{description}</p>}
      <a
        href="https://www.zeffy.com/en-US/donation-form/help-cca-secure-a-lasting-home-2?source=org-page"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-fit px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition-colors mx-auto font-nunito font-bold text-white focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:bg-indigo-800"
      >
        {buttonText}
      </a>
    </section>
  );
}
