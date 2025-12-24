export default function TopSection() {
  return (
    <section className="relative w-full py-16 border-t border-black/15">
      <div className="text-4xl md:text-9xl flex flex-row justify-around text-center font-medium text-black/30 font-[poppins] select-none">
        <div>
          Walk <span className="text-red-700/40">It.</span>
        </div>
        <div>
          Wear <span className="text-red-700/40">It.</span>{" "}
        </div>
        <div>
          Own <span className="text-red-700/40">It.</span>
        </div>
      </div>
    </section>
  );
}
