import Image from "next/image";
import { Code } from "@/app/components/prose";
import { docsUrl } from "@/app/site";

const reasons = [
  {
    title: "It starts when your code does.",
    body: "Routing, injection, and validation are decided at compile time. Booting is running the application, not discovering it.",
  },
  {
    title: "It feels like the framework you already know.",
    body: "Controllers, constructor injection, config files. The same shape of application, without the wait.",
  },
  {
    title: "It stays small.",
    body: "A short default stack, a fat JAR, and a place to swap pieces when you actually need to.",
  },
  {
    title: "It fails early.",
    body: "A broken wiring is a build error. What you wrote is what boots.",
  },
];

const maintainers = [
  {
    name: "yyuh",
    email: "yyuh@iridium4j.io",
    href: "https://codeberg.org/yyuh",
    avatar: "https://codeberg.org/avatars/251a14f88b5f5476d69ce7c45539cec6643253a72a21dcf63665d464a1671950",
  },
  {
    name: "Open",
    email: "contact@iridium4j.io",
    href: "mailto:contact@iridium4j.io",
  },
  {
    name: "Open",
    email: "contact@iridium4j.io",
    href: "mailto:contact@iridium4j.io",
  },
];

const quickstart = `plugins {
    id("cc.asylum.iridium") version "0.0.1"
}`;

const application = `@RestController
public class HelloController {

    @GET("/hello")
    public Response<String> hello(@RequestParam String name) {
        return Response.ok("Hello, " + name + "!");
    }
}`;

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col px-6">
      <section className="py-24 sm:py-32">
        <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
          Sub-second, Hardwired Java.
        </h1>
        <p className="text-muted mt-6 max-w-xl text-lg leading-8">
          Iridium generates routes, injection, and validation at compile time.
          The Spring Boot API, without the startup Spring Boot spends guessing.
          Zero reflection. Zero guesswork.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={docsUrl}
            className="bg-foreground text-background rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Read the docs
          </a>
          <a
            href="https://codeberg.org/iridium-projects/iridium-framework"
            className="border-line hover:border-muted rounded-full border px-5 py-2.5 text-sm"
          >
            View source
          </a>
        </div>
      </section>

      <section className="border-line border-t py-20">
        <h2 className="max-w-md text-2xl font-semibold tracking-tight">
          Why teams switch.
        </h2>
        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason.title}>
              <h3 className="text-lg font-medium tracking-tight">
                {reason.title}
              </h3>
              <p className="text-muted mt-3 text-sm leading-7">{reason.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-line grid items-start gap-12 border-t py-20 lg:grid-cols-[16rem_1fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Quick start</h2>
          <p className="text-muted mt-4 text-sm leading-7">
            One plugin, one main class, one controller. Then{" "}
            <code className="text-foreground">./gradlew run</code>.
          </p>
          <a href={docsUrl} className="text-accent mt-6 inline-block text-sm">
            Read the docs
          </a>
        </div>
        <div className="space-y-4">
          <Code>{quickstart}</Code>
          <Code>{application}</Code>
        </div>
      </section>

      <section className="border-line border-t py-20">
        <h2 className="text-2xl font-semibold tracking-tight">Maintainers</h2>
        <ul className="mt-10 flex flex-wrap gap-10">
          {maintainers.map((person, index) => (
            <li key={index}>
              <a href={person.href} className="block">
                {person.avatar ? (
                  <Image
                    src={person.avatar}
                    alt=""
                    width={112}
                    height={112}
                    className="size-28 rounded-full"
                  />
                ) : (
                  <span className="border-line text-muted flex size-28 items-center justify-center rounded-full border text-2xl">
                    +
                  </span>
                )}
                <span className="mt-3 block font-medium">{person.name}</span>
                <span className="text-muted mt-0.5 block text-sm">{person.email}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-line border-t py-20">
        <h2 className="text-2xl font-semibold tracking-tight">From the blog</h2>
        <ul className="mt-8 space-y-4">
          {["Soon", "Soon", "Soon"].map((title, index) => (
            <li
              key={index}
              className="border-line grid overflow-hidden rounded-lg border sm:grid-cols-[18rem_1fr]"
            >
              <span className="border-line text-muted flex h-56 items-center justify-center border-b text-5xl sm:h-full sm:min-h-56 sm:border-r sm:border-b-0">
                ?
              </span>
              <span className="flex items-center p-10 text-xl font-medium">
                {title}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-line border-t py-20">
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight">
            Start with a plugin and a main class.
          </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={docsUrl}
            className="bg-foreground text-background rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Get started
          </a>
          <a
            href="mailto:contact@iridium4j.io"
            className="border-line hover:border-muted rounded-full border px-5 py-2.5 text-sm"
          >
            Talk to us
          </a>
        </div>
        <p className="text-muted mt-6 text-sm">
          Open source. Looking for maintainers. contact@iridium4j.io
        </p>
      </section>
    </div>
  );
}
