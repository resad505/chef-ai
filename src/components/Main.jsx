export default function Main() {
    return (
        <>
            <main>
                <section className="flex justify-center mt-24 px-4">
                    <form className="flex items-center gap-3 w-full max-w-xl" action="">
                        <input
                            className="flex-1 px-3.25 py-2.25 border border-[#D1D5DB] rounded-md min-w-37.5"
                            type="text"
                            placeholder="e.g. oregano"
                        />
                        <button className="bg-black px-6 py-2.25 rounded-md text-white whitespace-nowrap shrink-0">
                            + Add ingredient
                        </button>
                    </form>
                </section>
            </main>
        </>
    )
}