import React from "react"
export default function Main() {
    const [ingredients, setIngredients] = React.useState(["banana", "lemon", "orange"])
    const ingredientElements = ingredients.map((x) => <li key={x}>{x}</li>)
    function submitData(e) {
        e.preventDefault()
        console.log("input entered")
        const formData = new FormData(e.currentTarget)
        const newFormData = formData.get("ingredients")
        setIngredients(prevIngredient => [...prevIngredient, newFormData])
        console.log(ingredients)
    }
    return (
        <>
            <main>
                <section className="flex flex-col justify-center items-center mt-24 px-4">
                    <form className="flex items-center gap-3 w-full max-w-xl" action=""
                        onSubmit={submitData}>

                        <input
                            className="flex-1 px-3.25 py-2.25 border border-[#D1D5DB] rounded-md min-w-37.5"
                            type="text"
                            placeholder="e.g. oregano"
                            name="ingredients"

                        />
                        <button className="bg-black px-6 py-2.25 rounded-md text-white whitespace-nowrap shrink-0">
                            + Add ingredient
                        </button>
                    </form>
                    <ul className="space-y-1 mt-5 ml-3 w-full max-w-xl list-disc list-inside">
                        {ingredientElements}
                    </ul>
                </section>
            </main>
        </>
    )
}