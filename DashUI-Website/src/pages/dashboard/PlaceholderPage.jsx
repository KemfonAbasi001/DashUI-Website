function PlaceholderPage({ title }) {
  return (
    <div className="min-h-full flex justify-center py-12.5">
      <div className="w-[93%] flex flex-col gap-2">
        <h1 className="text-[1.8rem] text-[#D1CFC0]">{title}</h1>
        <p className="text-[#AFAFAF]">This page is under construction.</p>
      </div>
    </div>
  );
}

export default PlaceholderPage;