export default function Header() {
  return (
    <>
      <header className="top-0 flex justify-center bg-white shadow-2xl">
        <div className="flex justify-between items-center">
          <img src="/public/chef.ai.png" className="w-11 h-14" alt="chef-ai logo" />
          <h1 className="px-4 py-6 text-[32px]">Chef AI</h1>
        </div>
      </header>
    </>
  )
}