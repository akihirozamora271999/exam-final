import React from "react";

export default function Contact() {
  const socialLinks = [
    {
      name: "Github",
      href: "https://github.com/akihirozamora271999",
      svg: (
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/hi.ro.639449/",
      svg: (
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      ),
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#0a0416] flex flex-col items-center justify-center text-center p-6">
      <div className="max-w-4xl">
        <h1 className="text-white text-5xl md:text-7xl font-mono font-bold mb-4">
          Find Me On
        </h1>

        <p className="text-white text-lg md:text-xl font-mono mb-10">
          Feel free to <span className="text-red-500 font-bold">connect</span>{" "}
          with me
        </p>

        {}
        <div className="flex flex-col gap-8 mb-16 font-mono">
          {}
          <div>
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2">
              Phone
            </p>
            <a
              href="tel:+639668005680"
              className="text-white text-xl md:text-2xl font-bold hover:text-red-500 transition-colors"
            >
              +63 966 800 5680
            </a>
          </div>

          {}
          <div>
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2">
              Gmail
            </p>
            <a
              href="mailto:akihirozamora@gmail.com"
              className="text-white text-xl md:text-2xl font-bold hover:text-red-500 transition-colors break-all"
            >
              akihirozamora@gmail.com
            </a>
          </div>
        </div>

        {/* Social Icons - Round White Circles */}
        <div className="flex justify-center gap-6 mb-20">
          {socialLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center hover:shadow-[0_0_20px_#a855f7] transition-all group"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 fill-[#0a0416] group-hover:fill-red-500 transition-colors"
              >
                {link.svg}
              </svg>
            </a>
          ))}
        </div>

        {/* Footer info */}
        <div className="pt-10 border-t border-white/10 w-full">
          <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">
            Designed & Developed by Hiro Custodio
          </p>
          <p className="text-zinc-600 font-mono text-[10px] mt-2">
            © 2026 AMA College · Cabanatuan City
          </p>
        </div>
      </div>
    </div>
  );
}
