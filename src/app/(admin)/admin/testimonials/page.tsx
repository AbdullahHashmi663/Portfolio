import { prisma } from "@/lib/prisma";
import { createTestimonial, deleteTestimonial } from "@/app/actions/admin";

export default async function TestimonialsManagerPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
          Manage <span className="text-[#ffd700]">Testimonials</span>
        </h1>
        <p className="text-zinc-500 font-mono text-sm">Endorsements shown on the portfolio.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 border border-[#ffd700]/20 bg-[#0a192f] p-6 rounded-xl self-start">
          <h2 className="text-lg font-bold text-white mb-4 uppercase">Add Testimonial</h2>
          <form action={createTestimonial} className="flex flex-col gap-4">
            <input name="name" placeholder="Name" required className="w-full bg-[#020c18] border border-white/10 rounded p-3 text-sm text-white outline-none" />
            <input name="role" placeholder="Role" required className="w-full bg-[#020c18] border border-white/10 rounded p-3 text-sm text-white outline-none" />
            <input name="company" placeholder="Company (optional)" className="w-full bg-[#020c18] border border-white/10 rounded p-3 text-sm text-white outline-none" />
            <textarea name="content" placeholder="Quote" required className="w-full bg-[#020c18] border border-white/10 rounded p-3 text-sm text-white outline-none h-24 resize-none" />
            <button type="submit" className="w-full py-3 rounded border border-[#ffd700]/30 bg-[#ffd700]/10 text-[#ffd700] font-bold text-sm uppercase cursor-pointer">
              Add
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          {testimonials.map((item) => (
            <div key={item.id} className="p-5 border border-white/5 bg-[#0a192f] rounded-xl">
              <p className="text-zinc-300 text-sm mb-3">&ldquo;{item.content}&rdquo;</p>
              <p className="text-white font-bold">{item.name}</p>
              <p className="text-zinc-500 text-xs">{item.role}{item.company ? ` · ${item.company}` : ""}</p>
              <form
                action={async () => {
                  "use server";
                  await deleteTestimonial(item.id);
                }}
                className="mt-3"
              >
                <button type="submit" className="text-xs text-red-400 border border-red-500/30 px-2 py-1 rounded cursor-pointer">
                  DELETE
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
