import Image from "next/image";
import { Camera } from "lucide-react";
import Link from "next/link";
import { BASE_PATH } from "@/lib/path"

const posts = [
  {
    title: "Morning pickup",
    location: "Neighborhood Cafe",
    image: `${BASE_PATH}/gallery/cafe1.png`,
  },
  {
    title: "Counter moment",
    location: "Coffee Bar",
    image: `${BASE_PATH}/gallery/cafe2.png`,
  },
  {
    title: "Window seat",
    location: "Corner Espresso",
    image: `${BASE_PATH}/gallery/cafe3.png`,
  },
  {
    title: "Table service",
    location: "Local Roastery",
    image: `${BASE_PATH}/gallery/cafe4.png`,
  },
  {
    title: "Cafe rush",
    location: "Downtown Coffee",
    image: `${BASE_PATH}/gallery/cafe1.png`,
  },
  {
    title: "Brand recall",
    location: "Daily Brew",
    image: `${BASE_PATH}/gallery/cafe3.png`,
  },
];

const marqueePosts = [...posts, ...posts];

function GalleryPost({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="group w-[76vw] max-w-[330px] shrink-0 sm:w-[310px]">
      <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-sm transition-all duration-500 group-hover:-translate-y-1">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={post.image}
            alt={`${post.title} branded coffee cup campaign`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 80vw, 310px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          {/* Instagram Badge */}
          <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur-md">
            <Camera className="h-4 w-4 text-white" />
            <span className="text-xs font-medium text-white">
              @sipmediaau
            </span>
          </div>

          {/* Content */}
          <div className="absolute bottom-5 left-5 right-5">
            <p className="font-serif text-2xl leading-none text-white">
              {post.title}
            </p>

            <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-widest text-white/80">
              {post.location}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function InstagramGallery() {
  return (
    <section className="overflow-hidden py-16 md:py-16">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-10">
        <div className="border-t border-foreground/20 pt-4">
          <p className="text-sm font-semibold uppercase tracking-[0.10em] text-foreground">
            INSTAGRAM GALLERY
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            {/* <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white px-4 py-2 shadow-sm">
              <Camera  className="size-4" />
              <span className="text-sm font-medium">
                @sipmediaau
              </span>
            </div> */}

            <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
              Real campaigns.
              <br />
              Real cafés.
              <br />
              Real customers.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="leading-relaxed text-muted-foreground">
              Follow SipMedia on Instagram for branded coffee cup campaigns,
              café partnerships, customer engagement stories, and local business
              advertising inspiration from across Melbourne.
            </p>

            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 text-xs font-medium tracking-widest text-foreground transition-all hover:bg-foreground hover:text-background"
            >
              <Camera  className="size-4" />
              FOLLOW @SIPMEDIAAU
            </Link>
          </div>
        </div>
      </div>

      <div
        className="instagram-marquee mt-12 flex gap-5 overflow-hidden"
        aria-label="Instagram gallery of branded coffee cup advertising campaigns"
      >
        <div className="instagram-marquee-track flex min-w-max gap-5 pl-6 md:pl-10">
          {marqueePosts.map((post, index) => (
            <GalleryPost key={`${post.title}-${index}`} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}